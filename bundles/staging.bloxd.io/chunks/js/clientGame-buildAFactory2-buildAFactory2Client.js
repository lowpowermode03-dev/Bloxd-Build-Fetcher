export const id = 12;
export const ids = [12];
export const modules = {
  39885: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      h: () => ow
    });
    const sw = new Map;

    function Kw(ww) {
      var dw;
      return null === ww ? null : null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : null
    }

    function ow(ww, dw) {
      return sw.set(ww, dw), () => {
        sw.get(ww) === dw && sw.delete(ww)
      }
    }
  },
  65805: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(45832);
    const Kw = [0, 0, 0];
    class ow {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw;
        this.pool = ww, this.origin = dw, this.count = 0, this.free = []
      }
      take() {
        var ww;
        const dw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
        return dw >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, dw + 1)), this.hide(dw), dw
      }
      release(ww) {
        this.hide(ww), this.free.push(ww)
      }
      write(ww, dw, xw, Kw) {
        const {
          records: ow
        } = this.pool, {
          origin: vw
        } = this, Ow = ww * sw.b;
        ow[Ow] = dw - vw[0], ow[Ow + 1] = xw - vw[1], ow[Ow + 2] = Kw - vw[2], ow[Ow + sw.c] = 0, this.pool.markDirty(ww)
      }
      hide(ww) {
        this.pool.records[ww * sw.b + sw.c] = 1, this.pool.markDirty(ww)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class vw {
      constructor(ww, dw, xw) {
        this.api = ww, this.model = dw, this.initialCapacity = xw, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ww) {
        let dw = this.kinds.get(ww);
        if (void 0 === dw) {
          const xw = this.api.createInstancePool({
            ...this.model,
            item: ww
          }, this.initialCapacity);
          null === xw || void 0 === xw || xw.setOrigin(this.origin[0], this.origin[1], this.origin[2]), dw = xw && new ow(xw, this.origin), this.kinds.set(ww, dw)
        }
        return dw
      }
      follow(ww) {
        const {
          origin: dw
        } = this;
        if (Math.abs(ww[0] - dw[0]) <= 512 && Math.abs(ww[1] - dw[1]) <= 512 && Math.abs(ww[2] - dw[2]) <= 512) return !1;
        dw[0] = Math.floor(ww[0]), dw[1] = Math.floor(ww[1]), dw[2] = Math.floor(ww[2]);
        for (const xw of this.kinds.values()) null === xw || void 0 === xw || xw.pool.setOrigin(dw[0], dw[1], dw[2]);
        return !0
      }
      commit() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.commit()
      }
      dispose() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.dispose();
        this.kinds.clear()
      }
    }
  },
  65768: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => gc
    });
    var sw = xw(66);
    const Kw = [{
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
      ow = 10;
    let vw = !0;

    function Ow() {
      return vw
    }

    function Ww(ww) {
      vw = ww
    }
    const Sw = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Cw() {
      return vw ? Kw.length : ow
    }

    function Hw(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = Kw[ww - 1]) || void 0 === xw ? void 0 : xw.reactorTier) && void 0 !== dw ? dw : 0
    }

    function bw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hw(ww) > 0;
      return xw && !vw ? "hidden" : ww <= dw ? "open" : xw ? dw < 5 ? "hidden" : dw < ow ? "teaser" : "locked" : "locked"
    }

    function mw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: sw,
        n: Kw
      } = tw(ww);
      return {
        key: dw[sw],
        params: {
          [sw]: xw ? String(Kw) : Kw
        }
      }
    }
    const Dw = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Yw(ww, dw) {
      return Hw(ww) > 0 && dw < ow
    }

    function tw(ww) {
      const dw = Hw(ww);
      if (dw > 0) return {
        kind: "atomic",
        n: dw,
        short: `A${dw}`
      };
      const xw = function(ww) {
        return ww >= 6 && ww <= 10 ? ww - 6 + 1 : 0
      }(ww);
      return xw > 0 ? {
        kind: "stage",
        n: xw,
        short: `S${xw}`
      } : {
        kind: "tier",
        n: ww,
        short: String(ww)
      }
    }

    function Mw(ww) {
      return Kw[Math.max(1, Math.min(ww, Kw.length)) - 1]
    }

    function nw(ww, dw) {
      return ww < dw ? function(ww) {
        var dw;
        return null !== (dw = Kw[ww]) && void 0 !== dw ? dw : null
      }(ww) : null
    }
    const Vw = "baf2CoreRequest";

    function Iw(ww) {
      var dw;
      return null !== (dw = ww.baf2CoreOpen) && void 0 !== dw ? dw : ow
    }
    const Nw = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Pw(ww) {
      return Nw.includes(ww)
    }
    const yw = (ww, dw) => dw.map((dw => [dw, [ww]])),
      Ew = Object.fromEntries([...yw("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...yw("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...yw("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...yw("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...yw("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...yw("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...yw("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...yw("Parts Bench", ["Focus Lens"]), ...yw("Machine Bench", ["Laser", "Collider"]), ...yw("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...yw("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...yw("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...yw("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...yw("Tool Bench", ["Mob Cage"]), ...yw("Tool Bench", ["Pocket Terminal"]), ...yw("Tool Bench", ["Comet Beacon"]), ...yw("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function fw(ww) {
      var dw;
      return null !== (dw = Ew[ww]) && void 0 !== dw ? dw : ["Workbench"]
    }

    function Jw(ww) {
      return fw(ww)[0]
    }
    Kw.slice(1).map(((ww, dw) => `Core Tier ${dw+2}`));
    var pw = xw(10389);
    const Tw = ["on", "hud", "off"];

    function Uw(ww) {
      return "on" === ww
    }
    const iw = "baf2RxRequest";

    function aw(ww, dw) {
      for (var xw = arguments.length, sw = new Array(xw > 2 ? xw - 2 : 0), Kw = 2; Kw < xw; Kw++) sw[Kw - 2] = arguments[Kw];
      return {
        baf2RxAt: [ww[0], ww[1], ww[2]],
        baf2RxVerb: dw,
        baf2RxArgs: sw
      }
    }
    const Aw = 2,
      jw = 4,
      hw = 8,
      qw = 16,
      uw = 32,
      rw = 64,
      lw = 128,
      kw = 256,
      Qw = 512;
    var Rw = xw(161);
    const zw = "Mob Farm",
      ew = {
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
      Gw = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Fw = {
        1: 20,
        2: 60,
        3: 120
      },
      Zw = "Caged ",
      Xw = " Spawner Block";

    function Bw(ww) {
      return `lifeform:${(0,Rw.od)(ww)}`
    }

    function Lw(ww) {
      if (!ww) return null;
      if (ww.startsWith(Zw)) {
        const dw = ww.slice(6);
        return Gw.includes(dw) ? dw : null
      }
      if (ww.endsWith(Xw)) {
        const dw = ww.slice(0, -14);
        return void 0 !== ew[dw] ? dw : null
      }
      return null
    }

    function gw(ww) {
      return !0 === ww.mobFarm
    }

    function wd(ww, dw) {
      return Fw[ew[dw]] * ww.opMs / 1e3
    }
    const dd = new Map;
    const xd = "baf2IslandsRequest",
      sd = "baf2CoopRequest";

    function Kd(ww) {
      const dw = Kw.findIndex((dw => dw.unlocks.includes(ww)));
      return dw < 0 ? 1 : dw + 1
    }

    function od(ww) {
      return Math.floor(ww).toLocaleString("en-US")
    }
    var vd = xw(65785);
    const Od = "baf2TerminalRequest";

    function Wd(ww, dw) {
      const xw = "number" === typeof ww ? ww : "one" === ww ? 1 : "stack" === ww ? 99 : dw;
      return Math.min(dw, xw)
    }
    const Sd = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Cd(ww) {
      return [0, 1, 2, 3].map((dw => 0 !== (ww & 1 << dw)))
    }

    function Hd(ww) {
      const dw = [];
      for (let xw = 8; xw + 2 < ww.length; xw += 3) dw.push([ww[xw], ww[xw + 1], ww[xw + 2]]);
      return {
        focus: [ww[0], ww[1], ww[2]],
        lasers: Cd(ww[3]),
        open: Cd(ww[4]),
        live: Cd(ww[5]),
        on: 1 === ww[6],
        state: Sd[ww[7]],
        blockers: dw
      }
    }
    const bd = "baf2ColRequest",
      md = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Dd = [{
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
    const Yd = "Biomass",
      td = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function cd(ww) {
      return {
        input: Yd,
        inputAmount: 1,
        output: ww,
        outputAmount: 1
      }
    }
    const Md = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      nd = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Vd = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Id = function(ww, dw) {
        return {
          input: ww,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: dw,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Nd = function(ww, dw) {
        return {
          ...Id(ww, dw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Pd = nd.map((ww => Nd(ww, "Biomass", 2))),
      yd = {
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
          recipes: [Id("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Id("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Id("Raw Gold", "Gold Grit", 2), Id("Messy Stone", "Sand"), Id("Gravel", "Sand"), Id("Raw Voltite", "Voltite Dust", 2), Id("Moonstone", "Moonstone Dust", 4), Id("Wheat Seeds", "Fertiliser"), Id("Raw Uranium", "Uranium Grit", 2), Nd("Mossy Messy Stone", "Sand"), ...Pd],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Id("Iron Grit", "Iron Bar"), Id("Copper Grit", "Copper Bar"), Id("Gold Grit", "Gold Bar"), Id("Raw Iron", "Iron Bar"), Id("Raw Copper", "Copper Bar"), Id("Raw Gold", "Gold Bar"), Id("Sand", "Glass"), Id("Messy Stone", "Stone"), ...Rw.wc.map((ww => Id(ww, "Charcoal", 1, 4))), Id("Wheat", "Bread", 1, 2), ...nd.map(((ww, dw) => Nd(ww, Vd[dw])))],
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
          recipes: [Id("Iron Bar", "Iron Plate"), Id("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Id("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Id("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Id("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Id("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Id("Raw Gold", "Gold Grit", 3), Id("Raw Voltite", "Voltite Dust", 3), Id("Messy Stone", "Sand", 2), Id("Gravel", "Sand", 2), Id("Moonstone", "Moonstone Dust", 6), Id("Raw Uranium", "Uranium Grit", 3), Nd("Mossy Messy Stone", "Sand", 2), ...Pd],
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
          table: md
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Id("Coal", "Diamond", 1, 24), Id("Voltite Dust", "Moonstone", 1, 12)],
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
        ...vd.m
      },
      Ed = {
        Crusher: [Id("Spent Pellet", "Glow Dust"), Id("Wheat Seeds", "Biomass"), Id("Wheat", "Biomass"), Id("Dead Bush", "Biomass"), Id("Dusk Moss", "Biomass"), Id("Rotten Flesh", "Biomass"), Id("Bone", "Biomass", 2)],
        "Shatter Mill": [Id("Spent Pellet", "Glow Dust"), Id("Wheat Seeds", "Biomass"), Id("Wheat", "Biomass"), Id("Dead Bush", "Biomass"), Id("Dusk Moss", "Biomass"), Id("Rotten Flesh", "Biomass"), Id("Bone", "Biomass", 2), ...Rw.wc.map((ww => Id(ww, "Biomass")))],
        Smelter: [Id("Biomass", "Fertiliser", 2)],
        Press: [Id("Coal", "Graphite", 1, 4)]
      },
      fd = "Power Coupler",
      Jd = "Advanced Coupler",
      pd = "Nova Coupler",
      Td = [{
        item: fd,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Jd,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: pd,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Ud = new Map;

    function Ad(ww) {
      var dw, xw;
      return null !== (dw = null !== (xw = ww.fuelSlot) && void 0 !== xw ? xw : ww.couplerSlot) && void 0 !== dw ? dw : null
    }

    function jd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ww.couplable) throw new Error(`${ww.kind} takes no Power Coupler`);
      let xw = Ud.get(ww);
      xw || (xw = [], Ud.set(ww, xw));
      let sw = xw[dw];
      if (!sw) {
        var Kw;
        const {
          divisor: ow,
          powerPerS: vw
        } = Td[dw - 1], Ow = ww.opMs / ow, Ww = void 0 !== ww.fluidMade || void 0 !== ww.cryoMade ? ww.powerPerOp : vw * Ow / 1e3;
        sw = {
          ...ww,
          fuelSlot: null,
          couplerSlot: null !== (Kw = Ad(ww)) && void 0 !== Kw ? Kw : void 0,
          opMs: Ow,
          powerPerOp: Ww,
          coupled: !0
        }, dw > 1 && (sw = {
          ...sw,
          couplerLevel: dw
        }), xw[dw] = sw
      }
      return sw
    }
    const hd = new Map;
    const qd = new Map;

    function ud(ww, dw) {
      if (null === dw || (xw = dw, !td.includes(xw))) return ww;
      var xw;
      let sw = qd.get(dw);
      return sw || (sw = {
        ...ww,
        recipes: [cd(dw)]
      }, qd.set(dw, sw)), sw
    }

    function rd(ww) {
      return !0 === ww.synth
    }
    const ld = (ww, dw, xw, sw) => ({
        output: ww,
        outputAmount: dw,
        tier: xw,
        inputs: sw.map((ww => {
          let [dw, xw] = ww;
          return {
            item: dw,
            amount: xw
          }
        }))
      }),
      kd = Object.fromEntries([ld("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), ld("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), ld("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ld("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), ld("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), ld("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), ld("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), ld("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), ld("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), ld("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), ld("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), ld("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), ld("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), ld("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), ld("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ld("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), ld("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ld("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), ld("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ld("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), ld("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), ld("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), ld("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), ld("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), ld("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), ld("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), ld("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), ld("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), ld("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), ld("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ww => [ww.output, ww]))),
      Qd = new Map;

    function Rd(ww, dw) {
      let xw = yd[ww];
      if (dw.atomic && (xw = function(ww) {
          const dw = Ed[ww.kind];
          if (!dw) return ww;
          let xw = hd.get(ww.kind);
          if (!xw) {
            const sw = new Set(dw.map((ww => ww.input))),
              Kw = ww.recipes.filter((ww => !sw.has(ww.input)));
            xw = {
              ...ww,
              recipes: [...Kw, ...dw]
            }, hd.set(ww.kind, xw)
          }
          return xw
        }(xw)), xw.synth) return ud(xw, dw.taught);
      if (dw.coupled && xw.couplable) return jd(xw, dw.level);
      const sw = xw.inputSlots && null !== dw.taught ? kd[dw.taught] : void 0;
      if (!sw) return xw;
      const Kw = `${ww}|${sw.output}`;
      let ow = Qd.get(Kw);
      return ow || (ow = {
        ...xw,
        bench: sw
      }, Qd.set(Kw, ow)), ow
    }
    const zd = ["Diamond", "Moonstone"];

    function ed(ww) {
      return new Set(ww.flatMap((ww => ww.bonus ? [ww.output, ww.bonus.item] : [ww.output])).filter((ww => !zd.includes(ww))))
    }
    const Gd = Object.values(yd).flatMap((ww => ww.recipes));
    ed(Gd.filter((ww => !0 !== ww.nuclear))), ed([...Gd.filter((ww => !0 === ww.nuclear)), ...Object.values(Ed).flat()]);

    function Fd(ww) {
      return null === ww.inputSlot && void 0 === ww.inputSlots && void 0 === ww.powerMade && void 0 === ww.fluidMade && !ww.treeCutter && void 0 === ww.table
    }

    function Zd(ww) {
      return !0 === ww.treeCutter
    }
    const Xd = ["Voltite Cell"];

    function Bd(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = ww.fuels) || void 0 === xw ? void 0 : xw.some((ww => Xd.includes(ww)))) && void 0 !== dw && dw
    }
    const Ld = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Rw.wc.map((ww => [ww, 8e3]))),
        ...Object.fromEntries(Rw.Lc.map((ww => [ww, 2e3]))),
        "Voltite Cell": 12e4
      },
      gd = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      wx = {
        "Uranium Deposit": 4e3
      };

    function dx(ww) {
      var dw;
      return null !== (dw = Object.keys(gd).find((dw => gd[dw] === ww))) && void 0 !== dw ? dw : null
    }

    function xx(ww) {
      return Md.includes(ww)
    }

    function sx(ww) {
      return !0 !== ww.nuclear || Ow()
    }
    var Kx = xw(486);
    var ox = xw(10470),
      vx = xw(10400),
      Ox = xw(10475),
      Wx = xw(10461);
    const Sx = "Reactor Controller",
      Cx = "Reactor Port",
      Hx = "Battery Cell",
      bx = ["fuel", "water", "waste"],
      mx = {
        fuel: Cx,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Dx = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Yx = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      tx = "Reactor Frame",
      cx = "Reactor Glass",
      Mx = {
        edge: [tx],
        cap: [cx, Cx],
        wall: [cx, Cx],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Sx]
      },
      nx = {
        edge: [Hx],
        cap: [Hx],
        wall: [Hx],
        inside: [Hx],
        ctrl: [Hx]
      },
      Vx = ["edge", "cap", "wall", "inside"],
      Ix = ["Reactor Slag"];

    function Nx(ww) {
      return Ix.includes(Px(ww))
    }

    function Px(ww) {
      const dw = ww.indexOf("|");
      return dw < 0 ? ww : ww.slice(0, dw)
    }

    function yx(ww) {
      return Px(ww) === Sx ? "reactor" : null
    }

    function Ex(ww) {
      return Px(ww) !== Cx ? null : ww.endsWith("|Water") ? "water" : ww.endsWith("|Waste") ? "waste" : "fuel"
    }

    function fx(ww) {
      const dw = Ex(ww);
      return null === dw ? null : Tx(mx[bx[(bx.indexOf(dw) + 1) % bx.length]], function(ww) {
        return ww.includes(Jx)
      }(ww))
    }
    const Jx = "|meta|rot1|Formed",
      px = new Set([tx, cx, Cx]);

    function Tx(ww, dw) {
      var xw;
      const sw = Px(ww);
      if (!px.has(sw)) return ww;
      if (sw !== Cx) return dw ? sw + Jx : sw;
      const Kw = null !== (xw = Ex(ww)) && void 0 !== xw ? xw : "fuel";
      return dw ? "fuel" === Kw ? sw + Jx : `${sw}${Jx}|${"water"===Kw?"Water":"Waste"}` : mx[Kw]
    }

    function Ux(ww, dw) {
      const xw = Xx(ww, dw);
      if ("Air" === xw) return !1;
      const sw = "reactor" === ww ? Mx : nx;
      return Vx.some((ww => sw[ww].includes(xw))) || "reactor" === ww && Ix.includes(xw)
    }

    function ix(ww) {
      return Yx[ww]
    }

    function ax(ww) {
      var dw;
      return null !== (dw = Dx[ww]) && void 0 !== dw ? dw : Dx[1]
    }

    function Ax(ww) {
      const [dw, , xw] = ax(ww);
      return [xw, 0, -dw]
    }

    function jx(ww, dw, xw, sw, Kw, ow) {
      return {
        ctrl: [ww[0], ww[1], ww[2]],
        rot: Dx[dw] ? dw : 1,
        w: xw,
        h: sw,
        d: Kw,
        cu: ow[0],
        cv: ow[1]
      }
    }

    function hx(ww, dw) {
      return "reactor" === ww ? [Math.floor((dw - 1) / 2), 0] : [0, 0]
    }

    function qx(ww, dw, xw, sw, Kw) {
      let ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww.rot;
      if (xw === ww.w && sw === ww.h && Kw === ww.d && ow === ww.rot) return ww;
      const [vw] = hx(dw, ww.w);
      if (ww.cu === vw && ww.cv <= 1) return jx(ww.ctrl, ow, xw, sw, Kw, hx(dw, xw));
      const Ow = (ww, dw) => Math.max(1, Math.min(dw, ww));
      return jx(ww.ctrl, ow, xw, sw, Kw, [Ow(ww.cu, xw - 2), 0 === ww.cv ? 0 : Ow(ww.cv, sw - 2)])
    }
    const ux = 11,
      rx = 2 * ux + 1;
    new Uint8Array(rx * rx * rx);

    function lx(ww) {
      return ww.w * ww.h * ww.d
    }

    function kx(ww) {
      const dw = Ax(ww.rot);
      return [ww.ctrl[0] - dw[0] * ww.cu, ww.ctrl[1] - ww.cv, ww.ctrl[2] - dw[2] * ww.cu]
    }

    function Qx(ww) {
      return ww.cv * ww.d * ww.w + ww.cu
    }

    function Rx(ww, dw) {
      const xw = dw % ww.w,
        sw = Math.floor(dw / ww.w) % ww.d;
      return [xw, Math.floor(dw / (ww.w * ww.d)), sw]
    }

    function zx(ww, dw) {
      const [xw, sw, Kw] = Rx(ww, dw), ow = kx(ww), vw = ax(ww.rot), Ow = Ax(ww.rot);
      return [ow[0] + Ow[0] * xw - vw[0] * Kw, ow[1] + sw, ow[2] + Ow[2] * xw - vw[2] * Kw]
    }

    function ex(ww, dw) {
      const xw = kx(ww),
        sw = ax(ww.rot),
        Kw = Ax(ww.rot),
        ow = dw[0] - xw[0],
        vw = dw[2] - xw[2],
        Ow = ow * Kw[0] + vw * Kw[2],
        Ww = -(ow * sw[0] + vw * sw[2]),
        Sw = dw[1] - xw[1];
      return Ow < 0 || Ow >= ww.w || Sw < 0 || Sw >= ww.h || Ww < 0 || Ww >= ww.d ? -1 : (Sw * ww.d + Ww) * ww.w + Ow
    }

    function Gx(ww, dw) {
      if (dw === Qx(ww)) return "ctrl";
      const [xw, sw, Kw] = Rx(ww, dw), ow = 0 === sw || sw === ww.h - 1, vw = Number(0 === xw || xw === ww.w - 1) + Number(ow) + Number(0 === Kw || Kw === ww.d - 1);
      return vw >= 2 ? "edge" : 1 === vw ? ow ? "cap" : "wall" : "inside"
    }

    function Fx(ww, dw) {
      const [xw, sw, Kw] = Rx(ww, dw);
      return 0 === xw || xw === ww.w - 1 || 0 === sw || sw === ww.h - 1 || 0 === Kw || Kw === ww.d - 1 ? -1 : ((sw - 1) * (ww.d - 2) + (Kw - 1)) * (ww.w - 2) + (xw - 1)
    }

    function Zx(ww, dw) {
      const xw = ww.w - 2,
        sw = ww.d - 2,
        Kw = dw % xw + 1,
        ow = Math.floor(dw / xw) % sw + 1;
      return ((Math.floor(dw / (xw * sw)) + 1) * ww.d + ow) * ww.w + Kw
    }

    function Xx(ww, dw) {
      const xw = Px(dw);
      return "reactor" === ww && xw === Sx ? tx : xw
    }

    function Bx(ww, dw, xw) {
      const sw = "ctrl" === dw ? Px(xw) : Xx(ww, xw);
      return ("reactor" === ww ? Mx : nx)[dw].includes(sw) ? "ok" : "Air" === sw ? "missing" : Ux(ww, xw) ? "wrong" : "blocked"
    }

    function Lx(ww, dw) {
      return "battery" === ww ? Hx : "inside" === dw ? null : function(ww, dw) {
        if ("inside" === dw || "ctrl" === dw || "battery" === ww) return null;
        return "edge" === dw ? tx : cx
      }(ww, dw)
    }
    const gx = {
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
      ws = "Collider",
      ds = "Laser",
      xs = "Star Alloy",
      ss = "Glow Dust",
      Ks = [ws, "_Collider Focus"];

    function os(ww) {
      return Ks.indexOf(Px(ww))
    }

    function vs(ww) {
      return Px(ww) === ds
    }

    function Os(ww) {
      return [
        [ww[0], ww[1], ww[2]],
        [ww[0], ww[1] + 1, ww[2]]
      ]
    }
    const Ws = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Ss(ww, dw, xw) {
      const sw = Ws[dw];
      return [ww[0] + sw[0] * xw, ww[1], ww[2] + sw[2] * xw]
    }

    function Cs(ww, dw) {
      if (dw[1] !== ww[1]) return null;
      const xw = dw[0] - ww[0],
        sw = dw[2] - ww[2];
      if (0 !== xw === (0 !== sw)) return null;
      const Kw = Math.abs(xw + sw);
      if (Kw > gx.LASER_D) return null;
      return {
        dir: sw < 0 ? 0 : xw > 0 ? 1 : sw > 0 ? 2 : 3,
        OW: Kw
      }
    }

    function Hs(ww, dw, xw) {
      const sw = dw => Math.abs(ww[0] - dw[0]) <= 1 && Math.abs(ww[1] - dw[1]) <= 1;
      return sw(dw) || sw(xw)
    }

    function bs(ww, dw) {
      return function(ww, dw, xw, sw) {
        return [0, 1, 2, 3].map((Kw => {
          for (let ow = 1; ow <= gx.LASER_D; ow++) {
            const vw = Ss(ww, Kw, ow);
            if (Hs([vw[0], vw[2]], dw, xw) || !sw(vw)) return !1
          }
          return !0
        }))
      }(Os(ww)[1], dw.spawnXZ, dw.coreXZ, (ww => ww[1] >= ox.p && ww[1] < ox.p + ox.r && ww[0] >= dw.minXZ[0] && ww[0] <= dw.maxXZ[0] && ww[2] >= dw.minXZ[1] && ww[2] <= dw.maxXZ[1]))
    }
    const ms = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Ds(ww) {
      return Math.max(48 + 16 * ww, Mw(ww).machineAllowance)
    }
    const Ys = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ts(ww) {
      const dw = ww.split("|")[0];
      return Ys.includes(dw) ? "Solar Panel" : dw === Ox.c ? "Fluid Pipe" : os(dw) >= 0 ? "Collider" : (xw = dw, ms.includes(xw) ? dw : null);
      var xw
    }
    const cs = "buildAFactory2Game:solarPanelDescription";
    const Ms = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function ns(ww, dw) {
      var xw;
      return null !== (xw = Ms.find((xw => {
        var sw;
        return (null !== (sw = ww.level(xw)) && void 0 !== sw ? sw : 0) >= dw
      }))) && void 0 !== xw ? xw : null
    }
    const Vs = "buildAFactory2Game:";
    let Is = null;
    const Ns = {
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
      Ps = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ys = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Es = {
        "Loot Chest": `${Vs}lookRuinChestName`
      };

    function fs(ww, dw) {
      var xw, sw, Kw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw;
      if ("Solar Panel" === ts(dw)) return {
        name: (0, Rw.td)(ww.displayName("Solar Panel")),
        detail: cs,
        detailItem: null
      };
      const vw = dw.endsWith(" Ore"),
        Ww = (Is ??= new Set([...Object.keys((0, vx.g)()), ...Object.keys((0, Ox.u)())].map((ww => ww.split("|")[0]))), Is).has(dw),
        Sw = vw || Ww ? null : function(ww) {
          var dw;
          return ww.endsWith(" Log") && !ww.startsWith("Barkless ") ? "lookLog" : ww.endsWith(" Sapling") ? "lookSapling" : ww.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (dw = Ns[ww]) && void 0 !== dw ? dw : null
        }(dw);
      if (!ww.isBlock(dw) || !vw && !Ww && null === Sw) return null;
      const Cw = null !== (xw = Es[dw]) && void 0 !== xw ? xw : (0, Rw.Jb)(dw, null !== (sw = ww.displayName(ow)) && void 0 !== sw ? sw : ww.displayName(dw));
      if (null !== Sw) return {
        name: Cw,
        detail: `${Vs}${Sw}`,
        detailItem: null
      };
      const Hw = null !== (Kw = Ps[dw]) && void 0 !== Kw ? Kw : Ow() ? ys[dw] : void 0;
      if (Ww && void 0 !== Hw) return {
        name: Cw,
        detail: `${Vs}${Hw}`,
        detailItem: null
      };
      const bw = gd[dw];
      if (void 0 !== bw) return {
        name: Cw,
        detail: `${Vs}lookDeposit`,
        detailItem: (0, Rw.Jb)(bw, ww.displayName(bw))
      };
      const mw = ww.harvestLevel(dw);
      if (vw && "rock" === ww.harvestType(dw) && 0 !== mw) {
        const dw = ns(ww, null !== mw && void 0 !== mw ? mw : 0);
        if (dw === Ms[0]) return {
          name: Cw,
          detail: `${Vs}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== dw) return {
          name: Cw,
          detail: `${Vs}lookPickaxe`,
          detailItem: (0, Rw.Jb)(dw, ww.displayName(dw))
        }
      }
      return {
        name: Cw,
        detail: (0, Rw.td)(ww.description(dw)),
        detailItem: null
      }
    }

    function ps(ww) {
      return ww < ox.p - 24
    }
    const Ts = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Us = "Wrench",
      as = "Nova Wrench";

    function As(ww) {
      return ww === Us || ww === as
    }
    const hs = [...ox.F, "Belt Lift", "Belt Drop"];
    const qs = ["Belt Lift", "Belt Drop"],
      us = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function rs(ww) {
      return ww.split("|")[0]
    }

    function ls(ww) {
      const dw = /\|rot(\d)/.exec(ww);
      return dw ? Number(dw[1]) : 1
    }

    function ks(ww) {
      return ww % 4 + 1
    }

    function Qs(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === dw && "" === xw ? ww : `${ww}|meta|rot${dw}${xw}`
    }

    function Rs(ww) {
      return rs(ww) === ox.v ? (0, ox.L)(ww) ? "gateRight" : "gateLeft" : (0, ox.S)(ww)
    }

    function zs(ww) {
      const dw = rs(ww),
        xw = ls(ww);
      if (ox.F.includes(dw)) return (0, ox.G)(dw, ks(xw), null);
      if (dw === ox.k) return (0, ox.V)(ks(xw), (0, ox.O)(ww));
      if (dw === ox.x) {
        const sw = us[(0, ox.S)(ww)];
        return null === sw ? Qs(dw, ks(xw)) : Qs(dw, xw, ox.B[sw])
      }
      return dw === ox.v ? (0, ox.L)(ww) ? Qs(dw, ks(xw)) : Qs(dw, xw, ox.n) : Wx.e.includes(dw) && !qs.includes(dw) || xx(dw) ? Qs(dw, ks(xw)) : null
    }

    function es(ww) {
      return Wx.e.includes(ww) || xx(ww) || null !== ts(ww)
    }

    function Gs(ww) {
      return "Solar Panel" === ts(ww)
    }
    const Fs = "buildAFactory2Game:",
      Zs = {
        leftFront: `${Fs}lookSplitDetail_leftFront`,
        frontRight: `${Fs}lookSplitDetail_frontRight`,
        gateRight: `${Fs}lookGateDetail_gateRight`
      };

    function Xs(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kw = Rs(ww),
        ow = null === Kw ? null : `${Fs}${Kw.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Kw}`,
        vw = null === Kw ? null : null !== (xw = Zs[Kw]) && void 0 !== xw ? xw : null;
      if (As(dw) && sw) {
        const xw = rs(ww);
        return dw === as && Ow() && function(ww) {
          return hs.includes(rs(ww))
        }(ww) ? {
          mode: ow,
          detail: vw,
          next: `${Fs}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: ow,
          detail: vw,
          next: es(xw) && !Gs(xw) ? `${Fs}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Ww = As(dw) ? zs(ww) : null;
      if (null === Ww) return {
        mode: ow,
        detail: vw,
        next: null,
        nextState: null
      };
      const Sw = Rs(Ww);
      return null === Sw || ls(Ww) !== ls(ww) ? {
        mode: ow,
        detail: vw,
        next: `${Fs}lookWrenchTurn`,
        nextState: null
      } : {
        mode: ow,
        detail: vw,
        next: `${Fs}lookWrenchNext`,
        nextState: `${Fs}lookWrenchState_${Sw}`
      }
    }
    const Bs = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Ls = "Arc Caster",
      gs = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      wK = (Object.values(gs), "Jet Chestplate"),
      dK = "Nova Jet Chestplate",
      xK = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      sK = Object.values(xK);

    function KK(ww, dw, xw) {
      return Math.min(function(ww) {
        return Ow() && Hw(ww) >= 5 ? 20 : 10
      }(xw), Math.floor(function(ww, dw) {
        return Math.max(0, ww) + (Ow() ? Math.max(0, dw) : 0)
      }(ww, dw) / 5))
    }

    function oK(ww, dw, xw) {
      const sw = KK(dw, xw, ww),
        Kw = Hw(ww),
        ow = (Kw >= 3 ? 55 : Kw >= 1 ? 50 : ww >= 8 ? 45 : 30) + sw,
        vw = Math.max(100 + sw, 2 * ow);
      return {
        arcDamage: ow,
        arcPierce: ww >= 7 ? 2 : 1,
        arcChain: ww >= 10,
        barrierMax: (Kw >= 4 ? 100 : Kw >= 2 ? 90 : ww >= 9 ? 80 : ww >= 6 ? 60 : 40) + 5 * sw,
        barrierRegenPerS: Kw >= 5 ? 20 : ww >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * sw,
        novaShieldRegenPerS: 32,
        bladeDamage: vw,
        bladePunch: Math.round(.5 * vw),
        forgeRank: sw
      }
    }
    const vK = {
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
    var OK = xw(39885),
      WK = xw(5035),
      SK = xw(5027),
      CK = xw(14),
      HK = xw(2303),
      bK = xw(1417),
      mK = xw(1428),
      DK = xw(1412),
      YK = xw.n(DK);

    function tK(ww) {
      return !0 === ww.field
    }
    const cK = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function MK(ww) {
      return cK.has(ww) ? `buildAFactory2Game:itemPlural_${(0,Rw.od)(ww)}` : null
    }
    var nK = xw(1567),
      VK = xw(1943),
      IK = xw(2991),
      NK = xw(2797),
      PK = xw(1971),
      yK = xw(42983),
      EK = xw(17),
      fK = xw(42980),
      JK = xw(45842);
    const pK = "baf2QuestView",
      TK = "baf2PlayerY",
      UK = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class iK {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ww, this.view = {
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
      set(ww, dw) {
        var xw, sw, Kw, ow, vw, Ow, Ww, Sw;
        const Cw = JSON.stringify(ww.baf2QuestName) === JSON.stringify(this.view.name),
          Hw = new Set(this.view.rows.filter((ww => ww.done)).map((ww => ww.id))),
          bw = new Set(this.view.rows.filter((ww => ww.justFinished)).map((ww => ww.id))),
          mw = ww.baf2QuestSide,
          Dw = null !== mw && !0 === ww.baf2QuestSideFocus;
        let Yw = !1,
          tw = 0;
        const Mw = ww.baf2QuestSteps.map((ww => {
            const dw = lK(ww, UK.has(ww[0]) ? ww[0] : "" + tw++),
              xw = Cw && dw.done && !Hw.has(dw.id);
            return dw.justFinished = xw || Cw && dw.done && bw.has(dw.id), Yw ||= xw, dw
          })),
          nw = rK(Mw);
        nw >= 0 && !Dw && (Mw[nw].current = !0);
        const Vw = !Cw && null !== ww.baf2QuestName,
          Iw = JSON.stringify(mw && [mw[0], mw[1]]),
          Nw = Iw === JSON.stringify(null !== (xw = null === (sw = this.view.side) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null),
          Pw = null !== mw && !this.sidesSeen.has(Iw);
        Pw && this.sidesSeen.add(Iw), this.serverTutorial = null !== (Kw = ww.baf2QuestTutorial) && void 0 !== Kw ? Kw : "on", (null !== (ow = ww.baf2QuestTutorialSeq) && void 0 !== ow ? ow : 0) >= this.pickSeq && this.endPick();
        const yw = !Cw || !Nw || ww.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ww.baf2QuestName,
          rows: Mw,
          reward: ww.baf2QuestReward,
          goal: ww.baf2QuestGoal,
          pulse: this.view.pulse + (Yw || Vw ? 1 : 0),
          itemNames: dw,
          side: mw && {
            name: [mw[0], mw[1]],
            row: {
              ...lK(mw[2], "side"),
              current: Dw
            },
            goal: null !== (vw = mw[3]) && void 0 !== vw ? vw : null
          },
          sideCameUpAt: Pw ? Date.now() : this.view.sideCameUpAt,
          tier: ww.baf2QuestTier,
          core: ww.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Ow = ww.baf2QuestAlso) && void 0 !== Ow ? Ow : [],
          depth: null !== (Ww = ww.baf2QuestDepth) && void 0 !== Ww ? Ww : null,
          tutorial: null !== (Sw = this.pickedTutorial) && void 0 !== Sw ? Sw : this.serverTutorial,
          tutorialKnown: !0
        }, this.Mb(), Yw && this.scheduleClear(), yw && this.requestBook()
      }
      setTutorial(ww) {
        return this.endPick(), this.pickedTutorial = ww, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Mb()
        }), JK.b), this.view = {
          ...this.view,
          tutorial: ww
        }, this.Mb(), this.pickSeq
      }
      onPlayerY(ww) {
        const dw = Math.floor(ww);
        dw !== this.playerY && (this.playerY = dw, this.view.depth && EK.m.Mb(TK, dw))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ww) {
        this.view = {
          ...this.view,
          chapters: ww.baf2BookChapters
        }, this.Mb()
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
            rows: this.view.rows.map((ww => ww.justFinished ? {
              ...ww,
              justFinished: !1
            } : ww))
          }, this.Mb()
        }), 2400)
      }
      Mb() {
        EK.m.Mb(pK, this.view, !0)
      }
    }

    function aK(ww, dw) {
      return ww.sideCameUpAt > 0 && dw - ww.sideCameUpAt < 2400
    }

    function AK(ww) {
      return (null === ww.name || jK(ww)) && null === ww.side && null !== ww.chapters
    }

    function jK(ww) {
      var dw;
      return "quest_forgeOngoing" === (null === (dw = ww.name) || void 0 === dw ? void 0 : dw[0])
    }

    function hK(ww) {
      return ww.filter((ww => !UK.has(ww.key)))
    }

    function qK(ww) {
      return ww.key.startsWith("stepCraft")
    }

    function uK(ww, dw) {
      const xw = new Set,
        sw = ww.side ? [...ww.rows, ww.side.row] : ww.rows;
      for (const ow of sw)
        if (!ow.done) {
          !ow.item || dw && !qK(ow) || xw.add(ow.item);
          for (const [ww, dw, sw] of null !== (Kw = ow.chips) && void 0 !== Kw ? Kw : []) {
            var Kw;
            dw < sw && xw.add(ww)
          }
        } return xw
    }

    function rK(ww) {
      const dw = ww.findIndex((ww => !ww.done && !ww.away));
      return dw >= 0 ? dw : ww.findIndex((ww => !ww.done))
    }

    function lK(ww, dw) {
      let [xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw] = ww;
      return {
        id: dw,
        key: xw,
        params: sw,
        item: Kw,
        amount: ow,
        total: vw,
        done: Ow,
        chips: null !== Ww && void 0 !== Ww ? Ww : null,
        current: !1,
        away: !0 === Sw,
        madeFor: null !== Cw && void 0 !== Cw ? Cw : [],
        also: null !== Hw && void 0 !== Hw ? Hw : [],
        justFinished: !1
      }
    }
    const kK = "baf2QuestItems",
      QK = new Set;
    let RK = new Set,
      zK = null;

    function eK(ww) {
      var dw;
      const xw = Uw(ww.tutorial),
        sw = xw ? uK(ww, !0) : QK;
      "inventory" === (null === (dw = bK.f.topDialog()) || void 0 === dw ? void 0 : dw.menu) ? (zK = null, (0, fK.s)(sw)) : zK = sw;
      const Kw = xw ? uK(ww, !1) : QK;
      (0, yK.b)(Kw, RK) || (RK = Kw, EK.m.Mb(kK, RK))
    }

    function GK() {
      const ww = EK.m.subscribe(pK, eK),
        dw = EK.m.subscribe("appManagerUpdated|menuStack", (ww => {
          "inventory" === (0, mK.C)(ww) && (() => {
            if (zK) {
              const ww = zK;
              zK = null, (0, fK.s)(ww)
            }
          })()
        }));
      return () => {
        EK.m.unsubscribe(ww), EK.m.unsubscribe(dw)
      }
    }

    function FK() {
      return (0, PK.e)(kK, (() => RK))
    }
    var ZK = xw(65774);
    const XK = [{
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

    function BK(ww, dw) {
      return [`Deposit Seed (${ww})`, {
        item: gd[`${ww} Deposit`],
        amount: dw
      }]
    }
    const LK = Object.fromEntries([BK("Coal", 8), BK("Iron", 8), BK("Copper", 8), BK("Gold", 6), BK("Voltite", 4), BK("Uranium", 4)]),
      gK = "Relay Coil",
      wo = new Map;

    function xo(ww) {
      let dw = wo.get(ww);
      if (!dw) {
        const xw = Math.max(1, ww);
        dw = XK.filter((ww => {
          var dw;
          return xw >= ww.fromTier && xw <= (null !== (dw = ww.untilTier) && void 0 !== dw ? dw : 1 / 0)
        })).map((ww => ww.later && xw >= ww.later.tier ? {
          ...ww,
          weight: ww.later.weight
        } : ww)), wo.set(ww, dw)
      }
      return dw
    }

    function so(ww) {
      return xo(ww).some((ww => {
        let {
          item: dw
        } = ww;
        return dw === gK
      }))
    }

    function Ko(ww) {
      return ww.startsWith("Deposit Seed (")
    }

    function oo(ww, dw) {
      const xw = xo(ww);
      return dw ? xw.filter((ww => dw(ww.item))) : xw
    }

    function vo(ww) {
      return ww.reduce(((ww, dw) => ww + dw.weight), 0)
    }

    function Oo(ww, dw) {
      const xw = oo(ww, dw),
        sw = vo(xw);
      return xw.map((ww => ({
        find: ww,
        chance: ww.weight / sw
      })))
    }
    const Wo = 6e4,
      So = new Intl.NumberFormat("en-US");

    function Co(ww, dw) {
      const xw = ww >= 10 ? Math.round(ww) : Math.round(10 * ww) / 10;
      return 0 === xw ? "0" : `${dw}${So.format(xw)}`
    }

    function Ho(ww) {
      return ww < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? So.format(ww) : ww < 1e6 ? `${ww<1e5?Math.floor(ww/100)/10:Math.floor(ww/1e3)}k` : Math.floor(ww / 1e5) / 10 + "M"
    }

    function bo(ww) {
      return ww < 0 ? "\u2212" + -ww : String(ww)
    }

    function mo(ww, dw) {
      const xw = Math.max(1, Math.round(dw));
      if (xw < 60) return ww("buildAFactory2Game:durationSeconds", {
        seconds: String(xw)
      });
      const sw = Math.round(xw / 60);
      if (sw < 60) return ww("buildAFactory2Game:durationMinutes", {
        minutes: String(sw)
      });
      const Kw = String(Math.floor(sw / 60));
      return sw % 60 === 0 ? ww("buildAFactory2Game:durationWholeHours", {
        hours: Kw
      }) : ww("buildAFactory2Game:durationHours", {
        hours: Kw,
        minutes: String(sw % 60)
      })
    }
    var Do = xw(65776),
      Yo = xw(1446);

    function to(ww, dw) {
      return null !== ww && ww > dw + 1
    }

    function co(ww) {
      const dw = 100 * ww;
      return String(dw <= 0 || dw >= 1 ? Math.round(dw) : Math.max(.1, Math.round(10 * dw) / 10))
    }

    function Mo(ww) {
      let {
        item: dw,
        amount: xw
      } = ww;
      return (0, Yo.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), xw > 1 && (0, Yo.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", xw]
        })]
      })
    }

    function no(ww) {
      let {
        label: dw,
        names: xw
      } = ww;
      const [Kw, ow] = (0, sw.useState)(!1), vw = xw.join(" / ");
      return (0, Yo.jsxs)(Yo.Fragment, {
        children: [(0, Yo.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: vw,
          "aria-expanded": Kw,
          onClick: () => {
            ow(!Kw)
          },
          children: dw
        }), Kw && (0, Yo.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: vw
        })]
      })
    }

    function Vo(ww) {
      let {
        tier: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), {
        key: sw,
        params: Kw
      } = mw(dw, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), ow = xw(`buildAFactory2Game:${sw}`, Kw);
      return (0, Yo.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Yo.jsx)(VK.b, {
          name: "lock"
        }), ow]
      })
    }
    const Io = (0, sw.createContext)(null);

    function No() {
      const {
        t: ww
      } = (0, nK.I)(), dw = (0, sw.useContext)(Io);
      return (0, sw.useEffect)((() => null === dw || void 0 === dw ? void 0 : dw()), [dw]), (0, Yo.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ww("buildAFactory2Game:recipeForQuest"),
        "aria-label": ww("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Po(ww) {
      let {
        title: dw,
        count: xw,
        children: Kw,
        startOpen: ow = !0
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), [Ow, Ww] = (0, sw.useState)((() => ow && !(0, Do.b)())), [Sw, Cw] = (0, sw.useState)(0), Hw = (0, sw.useCallback)((() => (Cw((ww => ww + 1)), () => {
        Cw((ww => ww - 1))
      })), []);
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2Recipes", {
          Open: Ow
        }),
        children: [(0, Yo.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Ww(!Ow)
          },
          "aria-expanded": Ow,
          children: [vw("buildAFactory2Game:recipesToggle", {
            title: dw,
            count: String(xw)
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Ow ? "\u25be" : "\u25b8"
          })]
        }), Ow && (0, Yo.jsxs)(Io.Provider, {
          value: Hw,
          children: [(0, Yo.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Kw
          }), Sw > 0 && (0, Yo.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Yo.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), vw("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const yo = "buildAFactory2Game:",
      Eo = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const fo = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Jo = {
        "Uranium Grit": ow,
        "Raw Uranium": ow
      };

    function po(ww) {
      var dw;
      return null !== (dw = Jo[ww]) && void 0 !== dw ? dw : Math.max(Kd(ww), fo[ww] ? Kd(fo[ww]) : 1, function(ww) {
        const dw = Kw.findIndex((dw => dw.cost.some((dw => dw.item === ww))));
        return dw > ow ? dw : 1
      }(ww))
    }

    function To(ww, dw) {
      return Uo(dw) ? po(dw) : function(ww) {
        if (Eo.has(ww)) return 1;
        const dw = Kw.findIndex((dw => dw.newDeposits.some((dw => {
          let {
            block: xw
          } = dw;
          return xw === ww
        }))));
        return dw < 0 ? 1 : dw + 1
      }(ww)
    }

    function Uo(ww) {
      return ww in Jo || Hw(po(ww)) > 0
    }

    function io(ww, dw) {
      return Rd(ww, {
        coupled: !1,
        taught: null,
        atomic: Ow() && dw >= 11
      }).recipes
    }

    function ao(ww, dw) {
      const xw = bw(ww, dw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hw(ww) > 0);
      return "open" === xw || "locked" === xw
    }

    function Ao(ww, dw) {
      return ww.map(((ww, xw) => ({
        value: ww,
        idx: xw,
        tier: dw(ww)
      }))).sort(((ww, dw) => ww.tier - dw.tier || ww.idx - dw.idx)).map((ww => {
        let {
          value: dw
        } = ww;
        return dw
      }))
    }

    function jo(ww, dw, xw) {
      const sw = bw(ww, dw);
      if ("hidden" === sw || "open" === sw) return null;
      if ("teaser" === sw) return {
        tag: {
          translationKey: `${yo}${xw?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${yo}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Kw = mw(ww, {
          tier: xw ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        ow = mw(ww, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${yo}${Kw.key}`,
          params: Kw.params
        },
        reason: {
          translationKey: `${yo}${ow.key}`,
          params: ow.params
        }
      }
    }

    function ho(ww) {
      return !Ko(ww)
    }

    function qo(ww) {
      let {
        seconds: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)();
      return (0, Yo.jsx)(Po, {
        title: xw("buildAFactory2Game:recipesCuts", {
          seconds: dw
        }),
        count: 1,
        children: (0, Yo.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Yo.jsx)(Mo, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Yo.jsx)(Mo, {
            item: "Maple Log",
            amount: 1
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipeName",
            children: xw("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function uo(ww) {
      let {
        fertilised: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)();
      return (0, Yo.jsxs)(Po, {
        title: xw("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Yo.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Yo.jsx)(Mo, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Yo.jsx)(Mo, {
            item: "Wheat",
            amount: 1
          }), (0, Yo.jsx)(Mo, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipeName",
            children: xw("buildAFactory2Game:recipeField")
          })]
        }), (0, Yo.jsxs)("li", {
          className: YK()("Baf2Recipe", {
            InUse: dw
          }),
          children: [(0, Yo.jsx)(Mo, {
            item: "Fertiliser",
            amount: 1
          }), (0, Yo.jsx)("span", {
            className: "Baf2RecipeName",
            children: xw("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function ro(ww) {
      let {
        tier: dw,
        seconds: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = function(ww) {
        return ww >= 5 ? Dd : md
      }(dw);
      return (0, Yo.jsx)(Po, {
        title: sw("buildAFactory2Game:recipesBringsUp", {
          seconds: xw
        }),
        count: Kw.length,
        children: Kw.map((ww => {
          let {
            item: dw,
            chance: xw
          } = ww;
          return (0, Yo.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Yo.jsx)(Mo, {
              item: dw,
              amount: 1
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(sw, dw)
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: sw("buildAFactory2Game:recipeChance", {
                percent: co(xw)
              })
            })]
          }, dw)
        }))
      })
    }

    function ko(ww) {
      let {
        tier: dw,
        seconds: xw,
        noSeeds: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), ow = FK(), vw = Oo(dw, sw ? ho : void 0), Ow = sw && Oo(dw).length > vw.length, Ww = so(dw);
      return (0, Yo.jsxs)(Po, {
        title: Kw("buildAFactory2Game:recipesRecycles", {
          seconds: xw
        }),
        count: vw.length,
        children: [vw.map((ww => {
          let {
            find: dw,
            chance: xw
          } = ww;
          return (0, Yo.jsxs)("li", {
            className: "Baf2Recipe",
            children: [ow.has(dw.item) && (0, Yo.jsx)(No, {}), (0, Yo.jsx)(Mo, {
              item: dw.item,
              amount: dw.amount
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(Kw, dw.item)
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Kw("buildAFactory2Game:recipeChance", {
                percent: co(xw)
              })
            })]
          }, dw.item)
        })), Ow && (0, Yo.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Yo.jsx)("span", {
            className: "Baf2RecipeName",
            children: Kw("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Ww && (0, Yo.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Yo.jsx)("span", {
            className: "Baf2RecipeName",
            children: Kw("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Qo(ww) {
      let {
        tier: dw,
        seconds: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = Object.entries(LK).filter((ww => {
        let [, {
          item: xw
        }] = ww;
        return ao(po(xw), dw, Uo(xw))
      }));
      return (0, Yo.jsx)(Po, {
        title: sw("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: xw
        }),
        count: Kw.length,
        children: Kw.map((ww => {
          let [dw, {
            item: xw,
            amount: Kw
          }] = ww;
          return (0, Yo.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Yo.jsx)(Mo, {
              item: dw,
              amount: 1
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Yo.jsx)(Mo, {
              item: xw,
              amount: Kw
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(sw, xw)
            })]
          }, dw)
        }))
      })
    }

    function Ro(ww) {
      let {
        tier: dw,
        seconds: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = FK(), ow = Ao(Object.entries(gd).filter((ww => {
        let [xw, sw] = ww;
        return ao(To(xw, sw), dw, Uo(sw))
      })), (ww => {
        let [dw, xw] = ww;
        return To(dw, xw)
      }));
      return (0, Yo.jsx)(Po, {
        title: sw("buildAFactory2Game:recipesDigs", {
          seconds: xw
        }),
        count: ow.length,
        children: ow.map((ww => {
          let [xw, ow] = ww;
          const vw = To(xw, ow),
            Ow = vw > dw ? vw : null,
            Ww = wx[xw],
            Sw = null === Ow && Kw.has(ow);
          return (0, Yo.jsxs)("li", {
            className: YK()("Baf2Recipe", {
              Locked: null !== Ow,
              Far: to(Ow, dw)
            }),
            children: [Sw && (0, Yo.jsx)(No, {}), (0, Yo.jsx)(Mo, {
              item: xw,
              amount: 1
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Yo.jsx)(Mo, {
              item: ow,
              amount: 1
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(sw, ow)
            }), void 0 !== Ww && (0, Yo.jsx)("span", {
              className: "Baf2RecipeMore",
              children: sw("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Ww)
              })
            }), null !== Ow && (0, Yo.jsx)(Vo, {
              tier: Ow
            })]
          }, xw)
        }))
      })
    }

    function zo(ww) {
      var dw;
      let {
        def: xw,
        seconds: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)();
      return (0, Yo.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Yo.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (dw = xw.fuels) && void 0 !== dw ? dw : []).map((ww => (0, Yo.jsx)(Mo, {
            item: ww,
            amount: 1
          }, ww))), (0, Yo.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Yo.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Yo.jsx)(VK.b, {
              name: "bolt"
            }), Kw("buildAFactory2Game:recipePower", {
              power: od(xw.powerMade),
              seconds: sw
            })]
          })]
        })
      })
    }

    function eo(ww) {
      let {
        def: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)();
      return (0, Yo.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Yo.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Yo.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Yo.jsx)(VK.b, {
              name: "bolt"
            }), xw("buildAFactory2Game:recipeMixer", {
              cryo: Co((0, vd.O)(dw, dw.cryoMade), "")
            })]
          })
        })
      })
    }

    function Go(ww) {
      let {
        def: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)();
      return (0, Yo.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Yo.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Yo.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Yo.jsx)(VK.b, {
              name: "bolt"
            }), xw("buildAFactory2Game:recipeCondenser", {
              power: Co((0, vd.O)(dw, dw.powerPerOp), ""),
              water: Co((0, vd.O)(dw, dw.fluidMade), "")
            })]
          })
        })
      })
    }

    function Fo(ww) {
      let {
        kind: dw,
        def: xw,
        input: sw,
        tier: Kw,
        noSeeds: ow = !1
      } = ww;
      const vw = String(xw.opMs / 1e3);
      return Zd(xw) ? (0, Yo.jsx)(qo, {
        seconds: vw
      }) : xw.field ? (0, Yo.jsx)(uo, {
        fertilised: null !== sw
      }) : xw.table ? (0, Yo.jsx)(ro, {
        tier: Kw,
        seconds: vw
      }) : xw.recycles ? (0, Yo.jsxs)(Yo.Fragment, {
        children: [(0, Yo.jsx)(ko, {
          tier: Kw,
          seconds: vw,
          noSeeds: ow
        }), (0, Yo.jsx)(Qo, {
          tier: Kw,
          seconds: vw
        })]
      }) : Fd(xw) ? (0, Yo.jsx)(Ro, {
        tier: Kw,
        seconds: vw
      }) : void 0 !== xw.fluidMade ? (0, Yo.jsx)(Go, {
        def: xw
      }) : void 0 !== xw.cryoMade ? (0, Yo.jsx)(eo, {
        def: xw
      }) : void 0 !== xw.powerMade ? (0, Yo.jsx)(zo, {
        def: xw,
        seconds: vw
      }) : (0, Yo.jsx)(Zo, {
        kind: dw,
        input: sw,
        tier: Kw,
        seconds: vw
      })
    }

    function Zo(ww) {
      let {
        kind: dw,
        input: xw,
        tier: sw,
        seconds: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), vw = FK(), Ow = Ao(function(ww) {
        const dw = new Map;
        for (const Kw of ww) {
          var xw, sw;
          const ww = [Kw.output, Kw.outputAmount, Kw.inputAmount, null === (xw = Kw.bonus) || void 0 === xw ? void 0 : xw.item, null === (sw = Kw.bonus) || void 0 === sw ? void 0 : sw.chance].join("|"),
            ow = dw.get(ww);
          ow ? ow.inputs.push(Kw.input) : dw.set(ww, {
            inputs: [Kw.input],
            inputAmount: Kw.inputAmount,
            output: Kw.output,
            outputAmount: Kw.outputAmount,
            bonus: Kw.bonus
          })
        }
        return [...dw.values()]
      }(io(dw, sw).filter(sx)), (ww => po(ww.output))).filter((ww => ao(po(ww.output), sw, Uo(ww.output))));
      return (0, Yo.jsx)(Po, {
        title: ow("buildAFactory2Game:recipesEach", {
          seconds: Kw
        }),
        count: Ow.length,
        children: Ow.map((ww => {
          const dw = null !== xw && ww.inputs.includes(xw),
            Kw = ww.inputs.length > 3 ? [dw ? xw : ww.inputs[0]] : ww.inputs,
            Ow = po(ww.output) > sw ? po(ww.output) : null,
            Ww = null === Ow && vw.has(ww.output);
          return (0, Yo.jsxs)("li", {
            className: YK()("Baf2Recipe", {
              InUse: dw,
              Locked: null !== Ow,
              Far: to(Ow, sw)
            }),
            children: [Ww && (0, Yo.jsx)(No, {}), Kw.map(((dw, xw) => (0, Yo.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [xw > 0 && (0, Yo.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Yo.jsx)(Mo, {
                item: dw,
                amount: ww.inputAmount
              })]
            }, dw))), Kw.length < ww.inputs.length && (0, Yo.jsx)(no, {
              label: ow("buildAFactory2Game:recipeMore", {
                count: String(ww.inputs.length - Kw.length)
              }),
              names: ww.inputs.filter((ww => !Kw.includes(ww))).map((ww => (0, ZK.h)(ow, ww)))
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Yo.jsx)(Mo, {
              item: ww.output,
              amount: ww.outputAmount
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(ow, ww.output)
            }), ww.bonus && (0, Yo.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [ow("buildAFactory2Game:recipeBonus", {
                percent: co(ww.bonus.chance)
              }), (0, Yo.jsx)(Mo, {
                item: ww.bonus.item,
                amount: 1
              })]
            }), null !== Ow && (0, Yo.jsx)(Vo, {
              tier: Ow
            })]
          }, `${ww.output}|${ww.inputs[0]}`)
        }))
      })
    }

    function Xo(ww) {
      let {
        taught: dw,
        tier: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = FK(), ow = Ao(Object.values(kd), (ww => ww.tier)).filter((ww => ao(ww.tier, xw)));
      return (0, Yo.jsx)(Po, {
        title: sw("buildAFactory2Game:benchCanMake"),
        count: ow.length,
        startOpen: !1,
        children: ow.map((ww => {
          const ow = ww.tier > xw,
            vw = !ow && Kw.has(ww.output);
          return (0, Yo.jsxs)("li", {
            className: YK()("Baf2Recipe", {
              InUse: ww.output === dw,
              Locked: ow,
              Far: to(ow ? ww.tier : null, xw)
            }),
            children: [vw && (0, Yo.jsx)(No, {}), (0, Yo.jsx)(Mo, {
              item: ww.output,
              amount: ww.outputAmount
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(sw, ww.output)
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ww.inputs.map((ww => (0, Yo.jsx)(Mo, {
              item: ww.item,
              amount: ww.amount
            }, ww.item))), ow && (0, Yo.jsx)(Vo, {
              tier: ww.tier
            })]
          }, ww.output)
        }))
      })
    }
    var Bo, Lo, go, wv, dv;
    const xv = yd.Generator,
      sv = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Kv = 1e3 * (null !== (Bo = xv.powerMade) && void 0 !== Bo ? Bo : 0) / xv.opMs,
      ov = Math.min(...(null !== (Lo = xv.fuels) && void 0 !== Lo ? Lo : []).map((ww => Ld[ww]))) / 1e3,
      vv = yd["Volt Engine"],
      Ov = 1e3 * (null !== (go = vv.powerMade) && void 0 !== go ? go : 0) / vv.opMs,
      Wv = Ld[null !== (wv = null === (dv = vv.fuels) || void 0 === dv ? void 0 : dv[0]) && void 0 !== wv ? wv : ""] / 1e3;

    function Sv(ww) {
      let {
        item: dw,
        label: xw,
        value: sw,
        note: Kw,
        dim: ow
      } = ww;
      return (0, Yo.jsxs)("li", {
        className: YK()("Baf2PowerRow", {
          Dim: ow
        }),
        children: [(0, Yo.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, Yo.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Yo.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: xw
          }), Kw && (0, Yo.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Kw
          })]
        }), (0, Yo.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: sw
        })]
      })
    }

    function Cv(ww, dw, xw, sw) {
      var Kw;
      const ow = void 0 === sw ? yd[ww] : function(ww, dw) {
          if (null === dw) return ww;
          let xw = dd.get(dw);
          return xw || (xw = {
            ...ww,
            powerPerOp: wd(ww, dw),
            farmMob: dw
          }, dd.set(dw, xw)), xw
        }(yd[ww], sw),
        vw = dw && ow.couplable ? jd(ow, xw) : ow;
      return 1e3 * (null !== (Kw = vw.powerPerOp) && void 0 !== Kw ? Kw : 0) / vw.opMs
    }

    function Hv(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow, Ww;
      let {
        message: Sw
      } = ww;
      const {
        t: Cw
      } = (0, nK.I)(), Hw = (ww, dw) => Cw("buildAFactory2Game:powerPerSecond", {
        rate: Co(ww, dw)
      }), [bw, mw] = Sw.baf2PowerGenerators, Dw = Sw.baf2PowerGeneratorFuel, Yw = Sw.baf2PowerSunPanels, tw = null !== (dw = Sw.baf2PowerSunShare) && void 0 !== dw ? dw : 1, Mw = Sw.baf2PowerVaults, nw = Sw.baf2PowerUsers, [Vw, Iw] = null !== (xw = Sw.baf2PowerEngines) && void 0 !== xw ? xw : [0, 0], Nw = null !== (sw = Sw.baf2PowerEngineCells) && void 0 !== sw ? sw : 0, Pw = null !== (Kw = Sw.baf2PowerPads) && void 0 !== Kw ? Kw : 0, yw = null !== (ow = Sw.baf2PowerCharge) && void 0 !== ow ? ow : 0, [Ew, fw] = null !== (vw = Sw.baf2PowerReactors) && void 0 !== vw ? vw : [0, 0], [Jw, pw] = null !== (Ow = Sw.baf2PowerBatteries) && void 0 !== Ow ? Ow : [0, 0];
      let Tw = Cw("buildAFactory2Game:powerEngineCells", {
        amount: String(Nw)
      });
      Nw > 0 && Iw > 0 && (Tw = Cw("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Nw),
        time: mo(Cw, Nw * Wv / Iw)
      }));
      let Uw = Cw("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Dw)
      });
      Dw > 0 && mw > 0 && (Uw = Cw("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Dw),
        time: mo(Cw, Dw * ov / mw)
      }));
      const iw = bw + Vw + Yw + Ew;
      return (0, Yo.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Yo.jsxs)("section", {
          children: [(0, Yo.jsxs)("h3", {
            children: [Cw("buildAFactory2Game:powerMaking"), (0, Yo.jsx)("span", {
              children: Hw(Sw.baf2PowerMadePerS, "+")
            })]
          }), (0, Yo.jsxs)("ul", {
            children: [0 === iw && (0, Yo.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Cw("buildAFactory2Game:powerNoMakers")
            }), bw > 0 && (0, Yo.jsx)(Sv, {
              item: "Generator",
              label: `${(0,ZK.h)(Cw,"Generator")} \xd7${bw}`,
              note: `${Cw("buildAFactory2Game:powerRunning",{amount:String(mw)})} \xb7 ${Uw}`,
              value: Hw(mw * Kv, "+"),
              dim: 0 === mw
            }), Vw > 0 && (0, Yo.jsx)(Sv, {
              item: "Volt Engine",
              label: `${(0,ZK.h)(Cw,"Volt Engine")} \xd7${Vw}`,
              note: `${Cw("buildAFactory2Game:powerRunning",{amount:String(Iw)})} \xb7 ${Tw}`,
              value: Hw(Iw * Ov, "+"),
              dim: 0 === Iw
            }), Yw > 0 && (0, Yo.jsx)(Sv, {
              item: "Solar Panel",
              label: `${(0,ZK.h)(Cw,"Solar Panel")} \xd7${Yw}`,
              note: Cw(tw < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Hw(4 * Yw * tw, "+")
            }), Ew > 0 && (0, Yo.jsx)(Sv, {
              item: "Reactor Frame",
              label: `${Cw("buildAFactory2Game:powerReactors")} \xd7${Ew}`,
              note: Cw("buildAFactory2Game:powerRunning", {
                amount: String(fw)
              }),
              value: Hw(null !== (Ww = Sw.baf2PowerReactorPerS) && void 0 !== Ww ? Ww : 0, "+"),
              dim: 0 === fw
            })]
          })]
        }), (0, Yo.jsxs)("section", {
          children: [(0, Yo.jsxs)("h3", {
            children: [Cw("buildAFactory2Game:powerStorage"), (0, Yo.jsx)("span", {
              children: od(Sw.baf2PowerCap)
            })]
          }), (Mw > 0 || Jw > 0) && (0, Yo.jsxs)("ul", {
            children: [Mw > 0 && (0, Yo.jsx)(Sv, {
              item: "Charge Vault",
              label: `${(0,ZK.h)(Cw,"Charge Vault")} \xd7${Mw}`,
              value: `+${od(8e3*Mw)}`
            }), Jw > 0 && (0, Yo.jsx)(Sv, {
              item: "Battery Cell",
              label: `${Cw("buildAFactory2Game:powerBatteries")} \xd7${Jw}`,
              value: `+${od(pw)}`
            })]
          })]
        }), (0, Yo.jsxs)("section", {
          children: [(0, Yo.jsxs)("h3", {
            children: [Cw("buildAFactory2Game:powerUsing"), (0, Yo.jsx)("span", {
              children: Hw(Sw.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Yo.jsxs)("ul", {
            children: [0 === nw.length && 0 === Pw && 0 === yw && (0, Yo.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Cw("buildAFactory2Game:powerNoUsers")
            }), nw.map((ww => {
              let [dw, xw, sw, Kw, ow = 1, vw] = ww, Ow = xw ? Cw(sv[ow - 1], {
                name: (0, ZK.h)(Cw, dw)
              }) : (0, ZK.h)(Cw, dw);
              return void 0 !== vw && (Ow = Cw("buildAFactory2Game:powerFarmName", {
                name: Ow,
                mob: Cw(Bw(vw))
              })), (0, Yo.jsx)(Sv, {
                item: dw,
                label: `${Ow} \xd7${sw}`,
                note: Cw("buildAFactory2Game:powerRunning", {
                  amount: String(Kw)
                }),
                value: Kw > 0 ? Hw(Kw * Cv(dw, xw, ow, vw), "\u2212") : Cw("buildAFactory2Game:powerIdle"),
                dim: 0 === Kw
              }, `${dw}|${xw}|${ow}|${vw}`)
            })), Pw > 0 && (0, Yo.jsx)(Sv, {
              item: "Charging Pad",
              label: `${(0,ZK.h)(Cw,"Charging Pad")} \xd7${Pw}`,
              value: Cw("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), yw > 0 && (0, Yo.jsx)(Sv, {
              item: "Homestead Core",
              label: Cw("buildAFactory2Game:powerCharge"),
              value: Hw(yw, "\u2212")
            }), Sw.baf2PowerStarved > 0 && (0, Yo.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Yo.jsx)(VK.b, {
                name: "triangle-exclamation"
              }), Cw("buildAFactory2Game:powerStarved", {
                amount: String(Sw.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var bv = xw(7621),
      mv = xw(2053),
      Dv = xw(7286);
    class Yv extends Dv.e {}

    function tv(ww, dw) {
      const xw = () => {
          const xw = ww.get();
          if (!xw || !dw) return xw;
          const [sw, Kw, ow] = xw.baf2PowerAt;
          return sw === dw[0] && Kw === dw[1] && ow === dw[2] ? xw : null
        },
        [Kw, ow] = (0, sw.useState)(xw);
      return (0, sw.useEffect)((() => (ow(xw()), ww.subscribe((() => {
        ow(xw())
      })))), [ww, ...null !== dw && void 0 !== dw ? dw : []]), Kw
    }

    function cv(ww) {
      return {
        stored: ww.baf2PowerStored,
        cap: ww.baf2PowerCap,
        madePerS: ww.baf2PowerMadePerS,
        usedPerS: ww.baf2PowerUsedPerS
      }
    }

    function Mv(ww) {
      let {
        stored: dw,
        cap: xw
      } = ww;
      return (0, Yo.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Yo.jsx)("div", {
          style: {
            width: `${Math.min(100,100*dw/Math.max(1,xw))}%`
          }
        })
      })
    }

    function nv(ww) {
      let {
        figures: dw,
        labelled: xw = !1
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = dw.madePerS - dw.usedPerS, {
        text: ow,
        draining: vw
      } = function(ww, dw) {
        let {
          stored: xw,
          cap: sw,
          madePerS: Kw,
          usedPerS: ow
        } = dw;
        const vw = Kw - ow;
        return xw >= sw ? {
          text: ww("buildAFactory2Game:powerFull"),
          draining: !1
        } : vw > .05 ? {
          text: ww("buildAFactory2Game:powerFullIn", {
            time: mo(ww, (sw - xw) / vw)
          }),
          draining: !1
        } : vw < -.05 ? {
          text: ww("buildAFactory2Game:powerEmptyIn", {
            time: mo(ww, xw / -vw)
          }),
          draining: !0
        } : {
          text: ww("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(sw, dw);
      return (0, Yo.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Yo.jsx)(Mv, {
          stored: dw.stored,
          cap: dw.cap
        }), (0, Yo.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Yo.jsx)("span", {
            children: sw(xw ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: od(dw.stored),
              cap: od(dw.cap)
            })
          }), (0, Yo.jsxs)("span", {
            className: YK()("Baf2PowerNet", {
              Draining: vw
            }),
            children: [sw("buildAFactory2Game:powerPerSecond", {
              rate: Co(Math.abs(Kw), Kw < 0 ? "\u2212" : "+")
            }), " \xb7 ", ow]
          })]
        })]
      })
    }

    function Vv(ww) {
      let {
        stored: dw,
        cap: xw,
        rates: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)();
      return sw ? (0, Yo.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Yo.jsx)(nv, {
          figures: {
            stored: dw,
            cap: xw,
            madePerS: sw[0],
            usedPerS: sw[1]
          },
          labelled: !0
        })
      }) : (0, Yo.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Yo.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Yo.jsx)(Mv, {
            stored: dw,
            cap: xw
          }), (0, Yo.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Yo.jsx)("span", {
              children: Kw("buildAFactory2Game:powerStoredLabelled", {
                stored: od(dw),
                cap: od(xw)
              })
            })
          })]
        })
      })
    }

    function Iv(ww) {
      let {
        store: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = tv(dw);
      return (0, Yo.jsx)(bv.d, {
        close: xw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2PowerTitle",
                children: sw("buildAFactory2Game:powerTitle")
              }), (0, Yo.jsx)("p", {
                children: sw("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Yo.jsx)(mv.i, {
              onClick: xw
            })]
          }), Kw && (0, Yo.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Yo.jsx)(nv, {
              figures: cv(Kw)
            }), (0, Yo.jsx)(Hv, {
              message: Kw
            })]
          })]
        })
      })
    }

    function Nv(ww) {
      var dw;
      let {
        kind: xw,
        def: Kw,
        bv: ow,
        power: vw,
        stored: Ow,
        cap: Ww
      } = ww;
      const {
        t: Sw
      } = (0, nK.I)(), Cw = tv(vw, ow), [Hw, bw] = (0, sw.useState)(!1);
      return (0, Yo.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Yo.jsx)(Fo, {
          kind: xw,
          def: Kw,
          input: null,
          tier: null !== (dw = null === Cw || void 0 === Cw ? void 0 : Cw.baf2PowerTier) && void 0 !== dw ? dw : 1
        }), (0, Yo.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Sw("buildAFactory2Game:powerTitle")
        }), Cw && (0, Yo.jsx)(nv, {
          figures: cv(Cw)
        }), !Cw && (0, Yo.jsx)(Vv, {
          stored: Ow,
          cap: Ww,
          rates: null
        }), Cw && (0, Yo.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            bw(!Hw)
          },
          "aria-expanded": Hw,
          children: Sw(Hw ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Cw && Hw && (0, Yo.jsx)(Hv, {
          message: Cw
        })]
      })
    }
    class Pv {
      constructor(ww) {
        this.sendMessageToServer = ww, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ww, dw) {
        this.sendMessageToServer(ww, dw)
      }
      sendIslandEdit(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = xw, this.send(ww, dw), this.islandEdits.count
      }
      syncIslandEdits(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: xw
        } = this, sw = dw - xw.lastAtMs < JK.b;
        xw.count = sw ? Math.max(xw.count, ww) : ww
      }
    }
    const yv = (0, sw.createContext)(null);

    function Ev() {
      const ww = (0, sw.useContext)(yv);
      if (!ww) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ww
    }

    function fv(ww, dw) {
      return null !== dw && void 0 !== dw ? dw : 1 === ww
    }

    function Jv(ww, dw) {
      return ww.every((ww => {
        var xw;
        let [sw, , Kw] = ww;
        return !fv(Kw, null === (xw = dw.get(sw)) || void 0 === xw ? void 0 : xw.Vb)
      }))
    }

    function pv(ww, dw, xw) {
      if (0 === ww.size) return ww;
      const sw = new Map(ww);
      for (const [Kw, ow] of ww) {
        const ww = dw.find((ww => {
          let [dw] = ww;
          return dw === Kw
        }));
        (!ww || ow.Vb === (1 === ww[2]) || ow.atMs < xw) && sw.delete(Kw)
      }
      return sw
    }

    function Tv(ww) {
      var dw;
      let {
        bv: xw,
        input: Kw,
        drops: ow,
        seconds: vw
      } = ww;
      const {
        t: Ow
      } = (0, nK.I)(), Ww = Ev(), [Sw, Cw] = (0, sw.useState)(new Map);
      (0, sw.useEffect)((() => {
        ow && Cw((ww => pv(ww, ow, Date.now() - JK.b)))
      }), [ow]), (0, sw.useEffect)((() => {
        const ww = function(ww, dw) {
          let xw = null;
          for (const {
              atMs: sw
            }
            of ww.values()) xw = null === xw ? sw : Math.min(xw, sw);
          return null === xw ? null : xw + dw
        }(Sw, JK.b);
        if (null === ww || !ow) return;
        const dw = setTimeout((() => {
          Cw((ww => pv(ww, ow, Date.now() - JK.b)))
        }), Math.max(0, ww - Date.now()) + 1);
        return () => {
          clearTimeout(dw)
        }
      }), [Sw, ow]);
      const Hw = Lw(Kw),
        bw = null !== Hw && null !== ow && Jv(ow, Sw),
        mw = function(ww, dw, xw) {
          return null === ww || null === dw || Jv(dw, xw) ? 0 : Fw[ew[ww]]
        }(Hw, ow, Sw);
      return (0, Yo.jsxs)(Po, {
        title: Ow("buildAFactory2Game:farmDropsTitle", {
          seconds: vw
        }),
        count: null !== (dw = null === ow || void 0 === ow ? void 0 : ow.length) && void 0 !== dw ? dw : 0,
        children: [mw > 0 && (0, Yo.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Ow("buildAFactory2Game:farmDropsPower", {
            power: String(mw)
          })
        }), (null === Hw || !ow) && (0, Yo.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Ow("buildAFactory2Game:farmDropsEmpty")
        }), bw && (0, Yo.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Ow("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Hw && (null === ow || void 0 === ow ? void 0 : ow.map((ww => {
          var dw;
          let [sw, Kw, ow] = ww;
          const vw = Kw < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Hw = fv(ow, null === (dw = Sw.get(sw)) || void 0 === dw ? void 0 : dw.Vb);
          return (0, Yo.jsxs)("li", {
            className: YK()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Hw
            }),
            children: [(0, Yo.jsx)(Mo, {
              item: sw,
              amount: 1
            }), (0, Yo.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, ZK.h)(Ow, sw)
            }), (0, Yo.jsx)("span", {
              className: "Baf2FarmRate",
              children: Ow(vw, {
                amount: String(Kw)
              })
            }), (0, Yo.jsx)("button", {
              type: "button",
              className: YK()("Baf2FarmToggle SmallTextBold", {
                Kept: Hw
              }),
              "aria-pressed": Hw,
              onClick: () => {
                Cw(new Map(Sw).set(sw, {
                  Vb: !Hw,
                  atMs: Date.now()
                })), Ww.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [xw[0], xw[1], xw[2]],
                  baf2FarmVoidItem: sw
                })
              },
              children: Ow(Hw ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, sw)
        })))]
      })
    }
    var Uv;
    const iv = String(null !== (Uv = yd.Synthesizer.waterPerOp) && void 0 !== Uv ? Uv : 0);

    function av(ww) {
      let {
        bv: dw,
        taught: xw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), ow = Ev(), [vw, Ow] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        null !== vw && xw === vw && Ow(null)
      }), [vw, xw]);
      const Ww = null !== vw && void 0 !== vw ? vw : xw;
      let Sw = Kw("buildAFactory2Game:synthPick");
      return null !== Ww && (Sw = Kw("buildAFactory2Game:synthGrows", {
        name: (0, ZK.h)(Kw, Ww),
        input: (0, ZK.h)(Kw, Yd),
        water: iv
      })), (0, Yo.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Yo.jsx)("div", {
          className: YK()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Ww
          }),
          children: Sw
        }), (0, Yo.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: td.map(((ww, xw) => {
            const sw = (0, ZK.h)(Kw, ww),
              vw = ww === Ww;
            return (0, Yo.jsx)("li", {
              children: (0, Yo.jsx)("button", {
                type: "button",
                className: YK()("Baf2SynthTile", {
                  Selected: vw
                }),
                title: sw,
                "aria-label": sw,
                "aria-pressed": vw,
                onClick: () => {
                  vw || (Ow(ww), ow.send("baf2Synth", {
                    baf2SynthAt: [dw[0], dw[1], dw[2]],
                    baf2SynthChoice: xw
                  }))
                },
                children: (0, Yo.jsx)(IK.e, {
                  itemName: ww,
                  amount: 0
                })
              })
            }, ww)
          }))
        })]
      })
    }
    const Av = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function jv(ww) {
      let {
        kind: dw,
        tier: xw,
        coupled: sw,
        level: Kw,
        slot: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ww = Kd(fd);
      if (!sw && null !== xw && xw < Ww) return (0, Yo.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Yo.jsx)(VK.b, {
            name: "lock"
          })
        }), (0, Yo.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: vw("buildAFactory2Game:upgradeLocked")
        }), (0, Yo.jsx)("span", {
          className: "Baf2TierTag",
          children: vw("buildAFactory2Game:tierTag", {
            tier: String(Ww)
          })
        })]
      });
      const Sw = function(ww, dw) {
          if (Ow() && "Crusher" !== ww && null !== dw) {
            if (hv(pd, dw)) return {
              item: pd,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (hv(Jd, dw)) return {
              item: Jd,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: fd,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(dw, xw),
        Cw = vw(sw ? Av[Kw - 1] : Sw.emptyKey),
        Hw = null !== xw ? function(ww, dw, xw, sw) {
          if (!Ow() || !xw || "Crusher" === ww || dw < 10) return null;
          const Kw = Kd(pd);
          if (sw < 3 && Kw > 1 && (2 === sw || dw >= Kw)) return {
            tier: Kw,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const ow = Kd(Jd);
          if (1 === sw && ow > 1) return {
            tier: ow,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(dw, xw, sw, Kw) : null;
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2UpgradeSocket", {
          Fitted: sw
        }),
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [sw && ow, !sw && (0, Yo.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Yo.jsx)(IK.e, {
              itemName: Sw.item,
              amount: 0
            })
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Yo.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: vw("buildAFactory2Game:upgradeTitle")
          }), (0, Yo.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Cw
          }), sw && Kw >= 2 && "Crusher" === dw && (0, Yo.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: vw("buildAFactory2Game:couplerCrusherHint")
          }), Hw && null !== xw && xw < Hw.tier && (0, Yo.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Yo.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Yo.jsx)(VK.b, {
                name: "lock"
              })
            }), vw(Hw.lockedKey), (0, Yo.jsx)("span", {
              className: "Baf2TierTag",
              children: vw("buildAFactory2Game:tierTag", {
                tier: String(Hw.tier)
              })
            })]
          }), Hw && null !== xw && xw >= Hw.tier && (0, Yo.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: vw(Hw.nextKey)
          })]
        })]
      })
    }

    function hv(ww, dw) {
      const xw = Kd(ww);
      return xw > 1 && dw >= xw
    }
    var qv = xw(10386);
    const uv = (0, vd.O)(yd.Condenser, yd.Condenser.fluidMade),
      rv = .05;
    class lv extends Dv.e {}

    function kv(ww) {
      return Co(ww, "")
    }

    function Qv(ww, dw, xw) {
      return ww(dw ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: xw
      })
    }

    function Rv(ww, dw, xw, sw) {
      return xw <= rv && sw <= rv ? null : sw <= rv || xw <= rv ? Qv(ww, dw, sw <= rv ? Co(xw, "+") : Co(sw, "\u2212")) : ww(dw ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: kv(xw),
        used: kv(sw)
      })
    }

    function zv(ww, dw) {
      return Math.min(100, 100 * ww / Math.max(1, dw))
    }

    function ev(ww) {
      let {
        stored: dw,
        cap: xw,
        netPerS: sw,
        rates: Kw,
        cryo: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ow = function(ww, dw, xw, sw) {
        return xw <= 0 ? ww("buildAFactory2Game:waterNoStorage") : dw >= xw ? ww("buildAFactory2Game:powerFull") : sw > rv ? ww("buildAFactory2Game:powerFullIn", {
          time: mo(ww, (xw - dw) / sw)
        }) : sw < -.05 ? dw <= 0 ? ww("buildAFactory2Game:waterEmpty") : ww("buildAFactory2Game:powerEmptyIn", {
          time: mo(ww, dw / -sw)
        }) : ww("buildAFactory2Game:powerSteady")
      }(vw, dw, xw, sw), Ww = xw > 0 && dw < xw && Math.abs(sw) <= rv, Sw = vw(ow ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Cw = null !== Kw ? `${Kw} \xb7 ${Ow}` : Ww ? Sw : `${Sw} \xb7 ${Ow}`;
      return (0, Yo.jsxs)(Yo.Fragment, {
        children: [(0, Yo.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Yo.jsx)("div", {
            style: {
              width: `${zv(dw,xw)}%`
            }
          })
        }), (0, Yo.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Yo.jsx)("span", {
            children: xw > 0 && vw("buildAFactory2Game:powerStored", {
              stored: (0, vd.W)(dw),
              cap: (0, vd.W)(xw)
            })
          }), (0, Yo.jsx)("span", {
            className: YK()("Baf2WaterNet", {
              Draining: sw < -.05
            }),
            children: Cw
          })]
        })]
      })
    }

    function Gv(ww) {
      let {
        water: dw,
        at: xw,
        side: sw = null
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), ow = Ev(), [vw, Ow, Ww] = dw;
      return (0, Yo.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Yo.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Kw(null === sw ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${sw}`)
          }), (0, Yo.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              ow.send(vd.J, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [xw[0], xw[1], xw[2]],
                baf2WaterOpenCryo: "cryoOut" === sw
              })
            },
            children: Kw("buildAFactory2Game:waterDetails")
          })]
        }), (0, Yo.jsx)(ev, {
          stored: vw,
          cap: Ow,
          netPerS: Ww,
          rates: Qv(Kw, "cryoOut" === sw, Co(Math.abs(Ww), Ww < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === sw
        })]
      })
    }

    function Fv(ww, dw) {
      var xw, sw, Kw;
      const ow = !0 === dw.baf2WaterCryo,
        vw = null !== (xw = null === (sw = dw.baf2WaterMakers.find((ww => ww[0] === (ow ? vd.e : "Condenser")))) || void 0 === sw ? void 0 : sw[1]) && void 0 !== xw ? xw : 0,
        Ow = [],
        Ww = (dw, xw, sw) => {
          dw > 0 && Ow.push(ww(1 === dw ? xw : sw, {
            count: String(dw)
          }))
        };
      return ow ? Ww(vw, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Ww(vw, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Ww(null !== (Kw = dw.baf2WaterPipes) && void 0 !== Kw ? Kw : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Ww(dw.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Ow.join(" \xb7 ")
    }

    function Zv(ww, dw) {
      if (!0 === dw.baf2WaterCryo) return function(ww, dw) {
        const xw = yd[vd.e];
        switch (dw.baf2WaterThis) {
          case "pipe":
            return {
              text: ww("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var sw;
            const [Kw, ow] = null !== (sw = dw.baf2WaterThisRates) && void 0 !== sw ? sw : [(0, vd.O)(xw, xw.cryoMade), (0, vd.O)(xw, xw.powerPerOp)];
            return !0 === dw.baf2WaterDriven ? {
              text: ww("buildAFactory2Game:cryoThisMixerDriven", {
                rate: kv(Kw)
              }),
              bad: !1
            } : {
              text: ww("buildAFactory2Game:cryoThisMixer", {
                rate: kv(Kw),
                power: kv(ow)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ww("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ww, dw);
      const xw = !0 === dw.baf2WaterDriven,
        sw = yd.Condenser;
      switch (dw.baf2WaterThis) {
        case "pipe":
          return {
            text: ww("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ww("buildAFactory2Game:waterThisTank", {
              tank: (0, vd.W)(vd.A),
              cap: (0, vd.W)(dw.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Kw;
          const [ow, vw] = null !== (Kw = dw.baf2WaterThisRates) && void 0 !== Kw ? Kw : [uv, (0, vd.O)(sw, sw.powerPerOp)];
          return xw ? {
            text: ww("buildAFactory2Game:waterThisCondenserDriven", {
              rate: kv(ow)
            }),
            bad: !1
          } : {
            text: ww("buildAFactory2Game:waterThisCondenser", {
              rate: kv(ow),
              power: kv(vw)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ww("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Xv(ww, dw) {
      const xw = dw.baf2WaterMakers.some((ww => !0 === ww[5]));
      if (!0 === dw.baf2WaterCryo) {
        const sw = dw.baf2WaterUsedPerS - dw.baf2WaterMadePerS,
          Kw = xw || sw <= rv ? 0 : (0, vd.L)(sw);
        return 0 === Kw ? null : Kw > 1 ? ww("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Kw)
        }) : ww("buildAFactory2Game:cryoNextOne")
      }
      const sw = xw ? null : function(ww, dw) {
        const xw = dw - ww;
        return xw <= rv ? null : Math.ceil(xw / uv)
      }(dw.baf2WaterMadePerS, dw.baf2WaterUsedPerS);
      return null === sw ? null : sw > 1 ? ww("buildAFactory2Game:waterNextCondensers", {
        condensers: String(sw)
      }) : ww("buildAFactory2Game:waterNextOne")
    }

    function Bv(ww) {
      let {
        item: dw,
        label: xw,
        note: sw,
        value: Kw,
        dim: ow,
        bad: vw
      } = ww;
      return (0, Yo.jsxs)("li", {
        className: YK()("Baf2WaterRow", {
          Dim: ow,
          Bad: vw
        }),
        children: [(0, Yo.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, Yo.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Yo.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: xw
          }), sw && (0, Yo.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: sw
          })]
        }), (0, Yo.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Kw
        })]
      })
    }

    function Lv(ww) {
      return qv.g[ww] ? ww : "Reactor Port"
    }

    function gv(ww) {
      let {
        message: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), sw = !0 === dw.baf2WaterCryo, Kw = (ww, dw) => Qv(xw, sw, Co(ww, dw));
      return (0, Yo.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Yo.jsxs)("section", {
          children: [(0, Yo.jsxs)("h3", {
            children: [xw("buildAFactory2Game:waterMakes"), (0, Yo.jsx)("span", {
              children: Kw(dw.baf2WaterMadePerS, "+")
            })]
          }), (0, Yo.jsxs)("ul", {
            children: [0 === dw.baf2WaterMakers.length && (0, Yo.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: xw(sw ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), dw.baf2WaterMakers.map((ww => {
              let [dw, sw, ow, vw, Ow, Ww] = ww;
              const Sw = xw("buildAFactory2Game:powerRunning", {
                amount: String(ow)
              });
              let Cw = Ow > 0 ? xw("buildAFactory2Game:waterMakerPower", {
                running: Sw,
                power: kv(Ow)
              }) : Sw;
              return Ww && (Cw = xw(0 === ow && vw <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Yo.jsx)(Bv, {
                item: dw,
                label: `${(0,ZK.h)(xw,dw)} \xd7${sw}`,
                note: Cw,
                value: ow > 0 || Ww && vw > 0 ? Kw(vw, "+") : xw("buildAFactory2Game:powerIdle"),
                dim: 0 === ow && !Ww,
                bad: Ww
              }, dw)
            }))]
          })]
        }), (0, Yo.jsxs)("section", {
          children: [(0, Yo.jsxs)("h3", {
            children: [xw("buildAFactory2Game:waterUses"), (0, Yo.jsx)("span", {
              children: Kw(dw.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Yo.jsxs)("ul", {
            children: [0 === dw.baf2WaterUsers.length && (0, Yo.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: xw(sw ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), dw.baf2WaterUsers.map((ww => {
              let [dw, sw, ow, vw] = ww;
              const Ow = qv.g[dw] ? (0, ZK.h)(xw, dw) : dw;
              return (0, Yo.jsx)(Bv, {
                item: Lv(dw),
                label: sw > 1 ? `${Ow} \xd7${sw}` : Ow,
                note: vw ? xw("buildAFactory2Game:waterPortFirst") : void 0,
                value: ow > 0 ? Kw(ow, "\u2212") : xw("buildAFactory2Game:powerIdle"),
                dim: 0 === ow
              }, dw)
            }))]
          })]
        })]
      })
    }

    function wO(ww) {
      var dw, xw, sw, Kw, ow;
      let {
        store: vw,
        close: Ow
      } = ww;
      const {
        t: Ww
      } = (0, nK.I)(), Sw = (0, Dv.f)(vw), Cw = null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterStored) && void 0 !== dw ? dw : 0, Hw = null !== (xw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterCap) && void 0 !== xw ? xw : 0, bw = null !== (sw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterMadePerS) && void 0 !== sw ? sw : 0, mw = null !== (Kw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterUsedPerS) && void 0 !== Kw ? Kw : 0, Dw = null !== (ow = null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterNetPerS) && void 0 !== ow ? ow : bw - mw, Yw = Sw && Zv(Ww, Sw), tw = Sw && Xv(Ww, Sw), Mw = !0 === (null === Sw || void 0 === Sw ? void 0 : Sw.baf2WaterCryo);
      return (0, Yo.jsx)(bv.d, {
        close: Ow,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Sw && Hw <= 0 ? (0, Yo.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Yo.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Yo.jsx)(IK.e, {
                  itemName: Mw ? Ox.e : vd.q,
                  amount: 0
                })
              }), (0, Yo.jsxs)("div", {
                children: [(0, Yo.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Ww(Mw ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Sw && (0, Yo.jsx)("p", {
                  children: Fv(Ww, Sw)
                })]
              })]
            }), (0, Yo.jsx)(mv.i, {
              onClick: Ow
            })]
          }), Sw && Yw && (0, Yo.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Yo.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Yo.jsx)(ev, {
                stored: Cw,
                cap: Hw,
                netPerS: Dw,
                cryo: Mw,
                rates: Rv(Ww, Mw, bw, mw)
              })
            }), (0, Yo.jsx)("div", {
              className: YK()("Baf2WaterThis", {
                Bad: Yw.bad
              }),
              children: Yw.text
            }), Sw.baf2WaterDriven && (0, Yo.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Yo.jsx)(VK.b, {
                name: "bolt"
              }), Ww(Mw ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), tw && (0, Yo.jsx)("p", {
              className: "Baf2WaterNext",
              children: tw
            }), (0, Yo.jsx)(gv, {
              message: Sw
            })]
          })]
        })
      })
    }

    function dO(ww) {
      let {
        requests: dw,
        children: xw
      } = ww;
      return (0, Yo.jsx)(yv.Provider, {
        value: dw,
        children: (0, Yo.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ww => {
            ww.repeat && "Enter" === ww.key && (ww.preventDefault(), ww.stopPropagation())
          },
          children: xw
        })
      })
    }
    class xO {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ww, dw) {
        const xw = this.get(ww);
        xw && null === dw.opLeftMs && null === dw.fuelLeftMs && dw.status === xw.status ? dw = {
          ...dw,
          opLeftMs: xw.opLeftMs,
          fuelLeftMs: xw.fuelLeftMs,
          burning: xw.burning
        } : this.updates++, this.pos = ww, this.view = dw;
        for (const sw of this.listeners) sw()
      }
      get(ww) {
        return null !== this.pos && this.pos[0] === ww[0] && this.pos[1] === ww[1] && this.pos[2] === ww[2] ? this.view : null
      }
      forget(ww) {
        null !== this.get(ww) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function sO(ww, dw, xw, sw) {
      return "noFuel" === dw && sw && !Bd(yd[ww]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === dw && !0 === (null === xw || void 0 === xw ? void 0 : xw.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === dw && !0 === (null === xw || void 0 === xw ? void 0 : xw.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === dw && !0 === (null === xw || void 0 === xw ? void 0 : xw.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === dw && !0 === (null === xw || void 0 === xw ? void 0 : xw.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : KO(dw, xw) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ww, dw) {
        const xw = yd[ww];
        if ("noFuel" === dw && void 0 !== xw.fuels) return Bd(xw) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (xw.mobFarm && ("noInput" === dw || "badInput" === dw)) return `buildAFactory2Game:machineStatus_${dw}MobFarm`;
        if ("outputFull" === dw && (void 0 !== xw.table || xw.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === dw && rd(xw)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== xw.cryoMade && ("noInput" === dw || "noOutlet" === dw || "fluidFull" === dw)) return `buildAFactory2Game:machineStatus_${dw}Mixer`;
        return `buildAFactory2Game:machineStatus_${dw}`
      }(ww, dw)
    }

    function KO(ww, dw) {
      return "noInput" === ww && null !== dw && void 0 !== dw && dw.input && dw.inputShort ? {
        input: dw.input,
        short: dw.inputShort
      } : null
    }

    function oO(ww) {
      return tK(ww) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ww.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function vO(ww) {
      const dw = (0, Rw.od)(ww);
      return `Baf2Pane Baf2Pane${dw.charAt(0).toUpperCase()}${dw.slice(1)}`
    }

    function OO(ww, dw) {
      const [xw, Kw] = (0, sw.useState)((() => ww.get(dw)));
      return (0, sw.useEffect)((() => {
        Kw(ww.get(dw));
        const xw = ww.subscribe((() => {
          Kw(ww.get(dw))
        }));
        return () => {
          xw(), ww.forget(dw)
        }
      }), [ww, ...dw]), xw
    }

    function WO(ww, dw, xw, sw) {
      const Kw = yd[ww],
        ow = dw && Kw.couplable ? jd(Kw, xw) : Kw,
        vw = null !== sw && Fd(ow) ? function(ww, dw) {
          var xw;
          return null !== (xw = null !== dw && Fd(ww) ? wx[dw] : void 0) && void 0 !== xw ? xw : ww.opMs
        }(ow, dx(sw)) : ow.opMs;
      return vw === ow.opMs ? ow : {
        ...ow,
        opMs: vw
      }
    }

    function SO(ww) {
      let {
        running: dw,
        opMs: xw,
        opLeftMs: sw,
        updateCount: Kw
      } = ww;
      return (0, Yo.jsx)("div", {
        className: YK()("Baf2MachineProgress", {
          Running: dw
        }),
        children: (0, Yo.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: xw / 1e3 + "s",
            animationDelay: null === sw ? void 0 : (sw - xw) / 1e3 + "s"
          }
        }, Kw)
      })
    }

    function CO(ww) {
      let {
        running: dw,
        leftMs: xw,
        periodMs: sw,
        updateCount: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), vw = Math.min(Math.max(null !== xw && void 0 !== xw ? xw : 0, 0), sw), Ow = dw && vw > 0, Ww = ow("buildAFactory2Game:machineBarFuel");
      return (0, Yo.jsx)("div", {
        className: YK()("Baf2FuelBurn", {
          Draining: Ow
        }),
        role: "img",
        title: Ww,
        "aria-label": Ww,
        children: (0, Yo.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Ow ? {
            animationDuration: sw / 1e3 + "s",
            animationDelay: (vw - sw) / 1e3 + "s"
          } : {
            transform: `scaleY(${vw/sw})`
          }
        }, Kw)
      })
    }

    function HO(ww, dw, xw) {
      let [sw, Kw] = xw;
      const ow = 1 !== sw ? MK(dw) : null;
      return {
        amount: sw,
        have: Kw,
        item: ww(ow || (0, ZK.e)(dw))
      }
    }

    function bO(ww) {
      return Fd(ww) ? "buildAFactory2Game:machineBarMining" : Zd(ww) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ww.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function mO(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw;
      let {
        kind: Iw,
        bv: Nw,
        store: Pw,
        power: yw,
        renderSlot: Ew
      } = ww;
      const {
        t: fw
      } = (0, nK.I)(), Jw = OO(Pw, Nw), pw = yd[Iw], Tw = null !== (dw = null === Jw || void 0 === Jw ? void 0 : Jw.coupled) && void 0 !== dw && dw, Uw = null !== (xw = null === Jw || void 0 === Jw ? void 0 : Jw.couplerLevel) && void 0 !== xw ? xw : 1, iw = WO(Iw, Tw, Uw, null !== (sw = null === Jw || void 0 === Jw || null === (Kw = Jw.dug) || void 0 === Kw ? void 0 : Kw.item) && void 0 !== sw ? sw : null), aw = null !== (ow = null === Jw || void 0 === Jw ? void 0 : Jw.status) && void 0 !== ow ? ow : null, Aw = null !== (vw = null === Jw || void 0 === Jw ? void 0 : Jw.power) && void 0 !== vw ? vw : null, jw = null !== (Ow = null === Jw || void 0 === Jw ? void 0 : Jw.opLeftMs) && void 0 !== Ow ? Ow : null, hw = null !== (Ww = null === Jw || void 0 === Jw ? void 0 : Jw.dug) && void 0 !== Ww ? Ww : null, qw = null !== hw && Fd(pw) ? wx[null !== (Sw = dx(hw.item)) && void 0 !== Sw ? Sw : ""] : void 0, uw = void 0 === qw ? null : 6e4 / qw, rw = null !== (Cw = null === Jw || void 0 === Jw ? void 0 : Jw.powerCap) && void 0 !== Cw ? Cw : 4e3, lw = null !== (Hw = null === Jw || void 0 === Jw ? void 0 : Jw.tier) && void 0 !== Hw ? Hw : null, kw = void 0 !== iw.powerMade, Qw = null !== pw.fuelSlot ? Ew(pw.fuelSlot) : null, Rw = Ad(pw), zw = !Tw && !0 === (null === Jw || void 0 === Jw ? void 0 : Jw.fuelFed), ew = !Tw && !0 === (null === Jw || void 0 === Jw ? void 0 : Jw.fuelFeeds), Gw = null !== pw.fuelSlot && !Tw, Fw = null !== (bw = null === Jw || void 0 === Jw ? void 0 : Jw.fuelLeftMs) && void 0 !== bw ? bw : null, Zw = function(ww, dw, xw) {
        var sw;
        const Kw = null === dw ? void 0 : Ld[dw];
        return Math.max(null !== (sw = null !== Kw && void 0 !== Kw ? Kw : xw) && void 0 !== sw ? sw : 0, ww.opMs)
      }(iw, null !== (mw = null === Jw || void 0 === Jw ? void 0 : Jw.burning) && void 0 !== mw ? mw : null, Fw), Xw = null !== (Dw = null === Jw || void 0 === Jw ? void 0 : Jw.fuelKeep) && void 0 !== Dw ? Dw : null, Bw = null === aw ? null : sO(Iw, aw, Jw, zw), Lw = null === aw ? null : KO(aw, Jw);
      return (0, Yo.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Yo.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: fw((0, ZK.e)(Iw))
          }), hw && (0, Yo.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [fw("Tree Cutter" === Iw ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Yo.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Yo.jsx)(IK.e, {
                itemName: hw.item,
                amount: 0
              })
            }), (0, Yo.jsx)(NK.c, {
              text: hw.name
            })]
          }), null !== uw && (0, Yo.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: fw("buildAFactory2Game:machineDigsFixed", {
              perMin: String(uw)
            })
          }), (null === Jw || void 0 === Jw ? void 0 : Jw.field) && (0, Yo.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Yo.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Yo.jsx)(IK.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), fw("buildAFactory2Game:machineField", {
              planted: String(Jw.field[0]),
              ripe: String(Jw.field[1])
            })]
          }), (0, Yo.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Yo.jsxs)("div", {
              className: YK()("Baf2MachineColumn", {
                Baf2Burns: Gw
              }),
              children: [null !== iw.inputSlot && (0, Yo.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Yo.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: fw(oO(iw))
                }), Ew(iw.inputSlot)]
              }), null !== pw.fuelSlot && !Tw && (0, Yo.jsxs)("div", {
                className: YK()("Baf2MachineSlot", {
                  Baf2FuelFed: zw
                }),
                children: [(0, Yo.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [zw && (0, Yo.jsx)(VK.b, {
                    name: "fire"
                  }), fw("buildAFactory2Game:machineFuel")]
                }), (0, Yo.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Yo.jsx)(CO, {
                    running: "running" === aw,
                    leftMs: Fw,
                    periodMs: Zw,
                    updateCount: Pw.updateCount
                  }), Qw]
                })]
              }), null !== pw.fuelSlot && Tw && (0, Yo.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Yo.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: fw("buildAFactory2Game:machineFuel")
                }), (0, Yo.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: fw("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": fw("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Yo.jsx)(VK.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Yo.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Yo.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: fw(bO(iw))
              }), (0, Yo.jsx)(SO, {
                running: "running" === aw,
                opMs: iw.opMs,
                opLeftMs: jw,
                updateCount: Pw.updateCount
              })]
            }), iw.outputSlots.length > 0 && (0, Yo.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Yo.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: fw("buildAFactory2Game:machineOutput")
              }), (0, Yo.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: iw.outputSlots.map((ww => (0, Yo.jsx)("div", {
                  children: Ew(ww)
                }, ww)))
              })]
            }), null !== Aw && kw && (0, Yo.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Yo.jsx)("div", {
                style: {
                  height: 100 * Aw / rw + "%"
                }
              })
            })]
          }), Gw && null !== Xw && (0, Yo.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Yo.jsx)(VK.b, {
              name: "arrows-rotate"
            }), fw(Zd(iw) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Xw)
            })]
          }), (zw || ew) && (0, Yo.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Yo.jsx)(VK.b, {
              name: "fire"
            }), fw(zw ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), pw.couplable && (0, Yo.jsx)(jv, {
            kind: Iw,
            tier: lw,
            coupled: Tw,
            level: Uw,
            slot: Rw === pw.fuelSlot ? Qw : null !== Rw ? Ew(Rw) : null
          }), null !== Aw && !kw && !0 === (null === Jw || void 0 === Jw ? void 0 : Jw.reactorPowered) && (0, Yo.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: fw("buildAFactory2Game:machineReactorPowered")
          }), null !== Aw && !kw && !0 !== (null === Jw || void 0 === Jw ? void 0 : Jw.reactorPowered) && (0, Yo.jsx)(Vv, {
            stored: Aw,
            cap: rw,
            rates: null !== (Yw = null === Jw || void 0 === Jw ? void 0 : Jw.powerRates) && void 0 !== Yw ? Yw : null
          }), (null === Jw || void 0 === Jw ? void 0 : Jw.water) && (0, Yo.jsx)(Gv, {
            water: Jw.water,
            at: Nw,
            side: Jw.cryo ? "waterIn" : null
          }), (null === Jw || void 0 === Jw ? void 0 : Jw.cryo) && (0, Yo.jsx)(Gv, {
            water: Jw.cryo,
            at: Nw,
            side: "cryoOut"
          }), null !== Jw && void 0 !== Jw && Jw.inertCoupler ? (0, Yo.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: fw("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, ZK.h)(fw, Jw.inertCoupler)
            })
          }) : null !== Bw && (0, Yo.jsx)("div", {
            className: YK()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== aw
            }),
            children: fw(Bw, Lw ? HO(fw, Lw.input, Lw.short) : void 0)
          })]
        }), (0, Yo.jsxs)("div", {
          className: YK()("Baf2MachineSide", {
            Baf2SynthSide: rd(pw)
          }),
          children: [rd(pw) && (0, Yo.jsx)(av, {
            bv: Nw,
            taught: null !== (tw = null === Jw || void 0 === Jw ? void 0 : Jw.taught) && void 0 !== tw ? tw : null
          }, Nw.join(",")), kw && (0, Yo.jsx)(Nv, {
            kind: Iw,
            def: iw,
            bv: Nw,
            power: yw,
            stored: null !== Aw && void 0 !== Aw ? Aw : 0,
            cap: rw
          }), gw(pw) && (0, Yo.jsx)(Tv, {
            bv: Nw,
            input: null !== (Mw = null === Jw || void 0 === Jw ? void 0 : Jw.input) && void 0 !== Mw ? Mw : null,
            drops: null !== (nw = null === Jw || void 0 === Jw ? void 0 : Jw.farm) && void 0 !== nw ? nw : null,
            seconds: String(iw.opMs / 1e3)
          }), !kw && !gw(pw) && !rd(pw) && (0, Yo.jsx)(Fo, {
            kind: Iw,
            def: iw,
            input: null !== (Vw = null === Jw || void 0 === Jw ? void 0 : Jw.input) && void 0 !== Vw ? Vw : null,
            tier: null !== lw && void 0 !== lw ? lw : 1,
            noSeeds: !0 === (null === Jw || void 0 === Jw ? void 0 : Jw.noSeeds)
          })]
        })]
      })
    }

    function DO(ww, dw, xw, sw) {
      var Kw;
      const ow = yd[ww],
        vw = [ow.inputSlot, ow.fuelSlot, ...null !== (Kw = ow.inputSlots) && void 0 !== Kw ? Kw : []].filter((ww => null !== ww));
      return {
        render: Kw => {
          let {
            bv: ow,
            renderSlot: vw
          } = Kw;
          return (0, Yo.jsx)(dO, {
            requests: sw,
            children: (0, Yo.jsx)(mO, {
              kind: ww,
              bv: ow,
              store: dw,
              power: xw,
              renderSlot: vw
            })
          })
        },
        quickMoveRange: vw.length > 0 ? [Math.min(...vw), Math.max(...vw) + 1] : [0, 0],
        className: vO(ww)
      }
    }
    const YO = "Assembler";

    function tO(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw;
      let {
        bv: Cw,
        store: Hw,
        renderSlot: bw
      } = ww;
      const {
        t: mw
      } = (0, nK.I)(), Dw = OO(Hw, Cw), Yw = null !== (dw = null === Dw || void 0 === Dw ? void 0 : Dw.tier) && void 0 !== dw ? dw : 1, tw = null !== (xw = null === Dw || void 0 === Dw ? void 0 : Dw.taught) && void 0 !== xw ? xw : null, Mw = Rd(YO, {
        coupled: !1,
        taught: tw
      }), nw = null !== (sw = Mw.bench) && void 0 !== sw ? sw : null, Vw = null !== (Kw = null === Dw || void 0 === Dw ? void 0 : Dw.status) && void 0 !== Kw ? Kw : null, Iw = null !== (ow = null === Dw || void 0 === Dw ? void 0 : Dw.power) && void 0 !== ow ? ow : null, Nw = null !== (vw = null === Dw || void 0 === Dw ? void 0 : Dw.powerCap) && void 0 !== vw ? vw : 4e3;
      return (0, Yo.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Yo.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: mw((0, ZK.e)(YO))
          }), nw && (0, Yo.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [mw("buildAFactory2Game:benchMakes"), (0, Yo.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Yo.jsx)(IK.e, {
                itemName: nw.output,
                amount: 0
              })
            }), (null === Dw || void 0 === Dw ? void 0 : Dw.taughtName) && (0, Yo.jsx)(NK.c, {
              text: Dw.taughtName
            }), nw.outputAmount > 1 && (0, Yo.jsxs)("span", {
              children: ["\xd7", nw.outputAmount]
            })]
          }), !nw && (0, Yo.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: mw("buildAFactory2Game:benchTeachHint")
          }), (0, Yo.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Yo.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Ow = Mw.inputSlots) && void 0 !== Ow ? Ow : []).map(((ww, dw) => {
                const xw = null === nw || void 0 === nw ? void 0 : nw.inputs[dw];
                return (0, Yo.jsxs)("div", {
                  className: YK()("Baf2BenchInput", {
                    Spare: !xw
                  }),
                  children: [(0, Yo.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [bw(ww), xw && (0, Yo.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Yo.jsx)(IK.e, {
                        itemName: xw.item,
                        amount: 0
                      })
                    })]
                  }), (0, Yo.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: xw ? `\xd7${xw.amount}` : "\xa0"
                  })]
                }, ww)
              }))
            }), (0, Yo.jsx)(SO, {
              running: "running" === Vw,
              opMs: Mw.opMs,
              opLeftMs: null !== (Ww = null === Dw || void 0 === Dw ? void 0 : Dw.opLeftMs) && void 0 !== Ww ? Ww : null,
              updateCount: Hw.updateCount
            }), (0, Yo.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Yo.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: mw("buildAFactory2Game:machineOutput")
              }), (0, Yo.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Mw.outputSlots.map((ww => (0, Yo.jsx)("div", {
                  children: bw(ww)
                }, ww)))
              })]
            })]
          }), null !== Iw && (0, Yo.jsx)(Vv, {
            stored: Iw,
            cap: Nw,
            rates: null !== (Sw = null === Dw || void 0 === Dw ? void 0 : Dw.powerRates) && void 0 !== Sw ? Sw : null
          }), null !== Vw && (0, Yo.jsx)("div", {
            className: YK()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Vw
            }),
            children: mw(sO(YO, Vw, Dw, !1))
          }), nw && nw.inputs.length > 1 && (0, Yo.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: mw("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Yo.jsx)(Xo, {
            taught: tw,
            tier: Yw
          }), nw && (0, Yo.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: mw("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function cO(ww) {
      var dw;
      const xw = null !== (dw = yd[YO].inputSlots) && void 0 !== dw ? dw : [];
      return {
        render: dw => {
          let {
            bv: xw,
            renderSlot: sw
          } = dw;
          return (0, Yo.jsx)(tO, {
            bv: xw,
            store: ww,
            renderSlot: sw
          })
        },
        quickMoveRange: [Math.min(...xw), Math.max(...xw) + 1],
        className: vO(YO)
      }
    }
    var MO = xw(106),
      nO = xw(1473),
      VO = xw(4770);
    const IO = 600,
      NO = .5,
      PO = 4,
      yO = 1200,
      EO = 140,
      fO = 100,
      JO = 32,
      pO = 16,
      TO = 100.5,
      UO = 90,
      iO = 1.5,
      aO = 50;

    function AO(ww) {
      switch (Px(ww)) {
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
    const jO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hO(ww) {
      const dw = Math.ceil(60 * ww / fO);
      return {
        fuel: Math.max(JO, dw),
        waste: Math.max(pO, dw)
      }
    }

    function qO(ww, dw, xw) {
      const [sw, Kw, ow] = [ww - 2, dw - 2, xw - 2];
      return 2 * (sw * Kw + Kw * ow + ow * sw) * EO
    }

    function uO(ww, dw, xw) {
      return Math.max(0, ww - 2) * Math.max(0, dw - 2) * Math.max(0, xw - 2)
    }

    function rO(ww, dw) {
      const [xw, sw, Kw] = ww, ow = xw * sw * Kw, vw = new Float32Array(ow);
      let Ow = 0,
        Ww = 0,
        Sw = 0,
        Cw = 0,
        Hw = 0;
      const bw = (ww, ow, vw) => ww < 0 || ww >= xw || ow < 0 || ow >= sw || vw < 0 || vw >= Kw ? 0 : dw[(ow * Kw + vw) * xw + ww];
      for (let tw = 0; tw < sw; tw++)
        for (let ww = 0; ww < Kw; ww++)
          for (let sw = 0; sw < xw; sw++) {
            const ow = (tw * Kw + ww) * xw + sw,
              mw = dw[ow];
            if (1 === mw) {
              Ow++;
              let dw = 0;
              for (const [xw, Kw, ow] of jO) {
                const vw = bw(sw + xw, tw + Kw, ww + ow);
                1 !== vw && 2 !== vw || dw++
              }
              vw[ow] = IO * (1 + NO * Math.min(dw, PO)), Cw += vw[ow]
            } else if (2 === mw) Ww++;
            else if (3 === mw) {
              Sw++;
              jO.some((dw => {
                let [xw, Kw, ow] = dw;
                return 1 === bw(sw + xw, tw + Kw, ww + ow)
              })) && (Hw += yO)
            }
          }
      const mw = qO(xw + 2, sw + 2, Kw + 2),
        Dw = Math.min(Cw, Hw, mw),
        Yw = Ow > 0 ? Cw * fO / Ow : 0;
      return {
        rods: Ow,
        graphite: Ww,
        channels: Sw,
        fuelHeat: Cw,
        cooling: Hw,
        size: mw,
        max: Dw,
        vol: ow,
        powerPerUnit: Yw,
        pelletsPerMin: Yw > 0 ? Dw / Yw * 60 : 0,
        waterPerS: Dw * vd.y,
        rodHeat: vw
      }
    }
    const lO = 0,
      kO = 1,
      QO = 6,
      RO = 7,
      zO = 8;

    function eO(ww, dw) {
      const [xw, sw, Kw] = ww, ow = new Uint8Array(xw * sw * Kw), vw = (ww, ow, vw) => ww < 0 || ww >= xw || ow < 0 || ow >= sw || vw < 0 || vw >= Kw ? 0 : dw[(ow * Kw + vw) * xw + ww];
      for (let Ow = 0; Ow < sw; Ow++)
        for (let ww = 0; ww < Kw; ww++)
          for (let sw = 0; sw < xw; sw++) {
            const Ww = (Ow * Kw + ww) * xw + sw,
              Sw = dw[Ww];
            if (1 === Sw) {
              let dw = 0;
              for (const [xw, Kw, ow] of jO) {
                const Ww = vw(sw + xw, Ow + Kw, ww + ow);
                dw += 1 === Ww || 2 === Ww ? 1 : 0
              }
              ow[Ww] = kO + Math.min(dw, PO)
            } else if (3 === Sw) {
              const dw = jO.some((dw => {
                let [xw, Kw, ow] = dw;
                return 1 === vw(sw + xw, Ow + Kw, ww + ow)
              }));
              ow[Ww] = dw ? QO : RO
            } else 2 === Sw && (ow[Ww] = zO)
          }
      return ow
    }

    function GO(ww) {
      return ww.fuelHeat <= ww.cooling && ww.fuelHeat <= ww.size ? "fuel" : ww.cooling <= ww.size ? "cooling" : "size"
    }
    const FO = UO;

    function ZO(ww, dw, xw) {
      return Math.round(ww * dw * xw * 25e3 * (1 + .25 * (Math.min(ww, dw, xw) - 2)))
    }

    function XO(ww) {
      return Math.max(0, Math.min(vd.i, ww))
    }

    function BO(ww, dw, xw) {
      const sw = dw * XO(xw);
      return ww <= 0 ? 0 : sw > 0 ? Math.min(200, 100 * ww / sw) : 200
    }

    function LO(ww, dw) {
      const xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? iO : 1;
      return Math.min(ww.fuelHeat * xw, ww.cooling * XO(dw), ww.size * xw)
    }

    function gO(ww) {
      return 2 + ww / 10
    }
    const wW = "buildAFactory2Game:";

    function dW(ww) {
      var dw;
      return null !== (dw = ww.baf2RxMood) && void 0 !== dw ? dw : function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const xw = [
          ["calm", 50],
          ["warm", FO],
          ["hot", TO]
        ];
        for (const [sw, Kw] of xw)
          if (ww < Kw + (sw === dw ? 3 : 0)) return sw;
        return "alarm"
      }(ww.baf2RxHeat)
    }
    const xW = 120;

    function sW(ww) {
      const dw = ww.baf2RxState;
      if ("running" === dw && ww.baf2RxHeat > TO) return {
        label: `${wW}rxState_tooHot`,
        tone: "bad",
        fix: `${wW}rxFix_tooHot`
      };
      switch (dw) {
        case "running":
          return {
            label: `${wW}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${wW}rxState_idle`, tone: "off", fix: `${wW}rxFix_idle`
          };
        case "scram":
          return {
            label: `${wW}rxState_scram`, tone: "off", fix: ww.baf2RxHeat < aO ? `${wW}rxFix_scramCool` : `${wW}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${wW}rxState_${dw}`, tone: "off", fix: `${wW}rxFix_${dw}`
          };
        case "melted":
          return {
            label: `${wW}rxState_melted`, tone: "bad", fix: `${wW}rxFix_melted`
          };
        default:
          return {
            label: `${wW}rxState_${dw}`, tone: "warn", fix: `${wW}rxFix_${dw}`
          }
      }
    }

    function KW(ww) {
      const [dw, xw, sw] = ww.baf2RxStats;
      return {
        fuelHeat: dw,
        cooling: xw * (ww.baf2RxCryo ? Math.max(1, XO(ww.baf2RxWater / 100)) : 1),
        size: sw
      }
    }

    function oW(ww) {
      var dw;
      const xw = "idle" === ww.baf2RxState || "running" === ww.baf2RxState && ww.baf2RxHeat <= TO || "scram" === ww.baf2RxState && ww.baf2RxHeat < aO;
      if (0 === (ww.baf2RxFlags & Qw) || !ww.baf2RxFormed || !xw) return null;
      const {
        fuelHeat: sw,
        cooling: Kw,
        size: ow
      } = KW(ww), vw = Math.min(sw, Kw, ow), Ow = GO({
        fuelHeat: sw,
        cooling: Kw,
        size: ow
      }), Ww = "cooling" === Ow && !0 === ww.baf2RxCryoOpen && !ww.baf2RxCryo, Sw = null !== (dw = ww.baf2RxCells) && void 0 !== dw ? dw : "", Cw = ("fuel" === Ow || "cooling" === Ow && !0 === ww.baf2RxCryo) && Sw.length > 0 && !Sw.includes(String(0)), Hw = Ww ? "Cryo" : "scram" === ww.baf2RxState ? "Off" : "";
      return vw < 12e3 ? {
        key: `${wW}rxGrow_${Cw?"full":Ow}${Hw}`,
        amount: vw
      } : null
    }

    function vW(ww, dw) {
      return ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
    }

    function OW(ww) {
      return [...ww].sort(((ww, dw) => Number(dw[2] < dw[1]) - Number(ww[2] < ww[1])))
    }

    function WW(ww, dw) {
      return dw.some((dw => {
        let [xw, sw] = dw;
        return !(sw <= 0) && ["edge", "cap", "wall", "inside"].some((dw => xw === Lx(ww, dw)))
      }))
    }

    function SW(ww, dw, xw) {
      const sw = ww.baf2RxFuel - ww.baf2RxPu > 0 ? xw : 0;
      return {
        full: ww.baf2RxWaste > dw - 3,
        fullInS: sw > 0 ? Math.max(0, dw - ww.baf2RxWaste) / sw : null
      }
    }
    const CW = {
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

    function HW(ww) {
      return bW[ww]
    }
    const bW = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function mW(ww) {
      let [dw, xw, sw] = ww;
      return Math.ceil(qO(dw, xw, sw) * vd.y)
    }

    function DW(ww, dw) {
      return "battery" === ww ? dw[0] * dw[1] * dw[2] : function(ww) {
        let [dw, xw, sw] = ww;
        return dw * xw * sw - Math.max(0, dw - 2) * Math.max(0, xw - 2) * Math.max(0, sw - 2)
      }(dw) - 1
    }

    function YW(ww) {
      const dw = Math.max(0, ww);
      if (dw < 10) return String(Math.round(10 * dw) / 10);
      if (dw < 1e4) return Math.round(dw).toLocaleString("en-US");
      if (dw < 1e6) return `${dw<1e5?(Math.floor(dw/100)/10).toFixed(1):Math.floor(dw/1e3)}k`;
      const xw = dw / 1e6;
      return `${xw<10?(Math.floor(100*xw)/100).toFixed(2):xw<100?(Math.floor(10*xw)/10).toFixed(1):Math.floor(xw)}M`
    }

    function tW(ww) {
      return ww <= 0 ? "0" : ww >= 10 ? String(Math.round(ww)) : ww.toFixed(ww >= 1 ? 1 : 2)
    }

    function cW(ww) {
      const dw = zx(ww, 0),
        xw = zx(ww, lx(ww) - 1);
      return {
        lo: [Math.min(dw[0], xw[0]), Math.min(dw[1], xw[1]), Math.min(dw[2], xw[2])],
        hi: [Math.max(dw[0], xw[0]) + 1, Math.max(dw[1], xw[1]) + 1, Math.max(dw[2], xw[2]) + 1]
      }
    }
    const MW = "buildAFactory2Game:",
      nW = [`${MW}colNorth`, `${MW}colEast`, `${MW}colSouth`, `${MW}colWest`];

    function VW(ww) {
      return function(ww) {
        if (!Number.isFinite(ww)) return "";
        const dw = Math.max(1, Math.round(ww));
        if (dw < 60) return `${dw}s`;
        const xw = dw % 60;
        return 0 === xw ? dw / 60 + "m" : `${Math.floor(dw/60)}m ${xw}s`
      }(function(ww) {
        const dw = gx.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ww))];
        return dw > 0 ? gx.NOVA_FOCUS / dw : 1 / 0
      }(ww))
    }

    function IW(ww) {
      const dw = Math.abs(Math.round(ww));
      return dw < 1e3 ? Math.round(ww).toLocaleString("en-US") : dw < 1e6 ? `${dw<1e5?(ww/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ww/1e3)}k` : `${(ww/1e6).toFixed(dw<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function NW(ww, dw, xw) {
      if (os(dw) >= 0) {
        const dw = function(ww, dw) {
          return ww.find((ww => {
            let {
              focus: xw
            } = ww;
            return xw[0] === dw[0] && xw[2] === dw[2] && (dw[1] === xw[1] || dw[1] === xw[1] - 1)
          }))
        }(ww, xw);
        if (!dw) return null;
        const Kw = function(ww) {
          let dw = 0,
            xw = 0;
          for (let sw = 0; sw < 4; sw++) dw += ww.laser[sw] ? 1 : 0, xw += ww.live[sw] ? 1 : 0;
          return {
            lasers: dw,
            live: xw,
            focusPerS: gx.FOCUS_BY_LASERS[xw],
            drawPerS: gx.LASER_DRAW * xw
          }
        }({
          laser: dw.lasers,
          live: dw.live
        });
        if (0 === Kw.lasers || "noLasers" === dw.state) return {
          key: `${MW}lookColNoLasers`
        };
        if (0 === Kw.live) return {
          key: `${MW}lookColOff_blocked`
        };
        if (!(dw.on && Kw.live > 0) && ("running" !== (sw = dw.state) && "slowed" !== sw)) return {
          key: `${MW}lookColOff_${dw.state}`
        };
        if (Kw.live < Kw.lasers) return {
          key: `${MW}lookColLasersSome`,
          params: {
            lasers: String(Kw.lasers),
            live: String(Kw.live)
          }
        };
        const ow = dw.open.filter(Boolean).length;
        return ow < 4 ? {
          key: `${MW}lookColLasersSpots`,
          params: {
            live: String(Kw.live),
            spots: String(ow),
            time: VW(Kw.live)
          }
        } : {
          key: `${MW}lookColLasers`,
          params: {
            live: String(Kw.live),
            time: VW(Kw.live)
          }
        }
      }
      var sw;
      if (!vs(dw)) return null;
      const Kw = function(ww, dw) {
        for (const xw of ww) {
          const ww = Cs(xw.focus, [dw[0], dw[1], dw[2]]);
          if (ww && ww.OW === gx.LASER_D && xw.lasers[ww.dir]) return {
            entry: xw,
            dir: ww.dir
          }
        }
        return null
      }(ww, xw);
      if (!Kw) return {
        key: `${MW}lookLaserNoCollider`
      };
      const {
        entry: ow,
        dir: vw
      } = Kw;
      return ow.open[vw] ? ow.live[vw] ? {
        key: ow.on ? `${MW}lookLaserFiring` : `${MW}lookLaserReady`
      } : {
        key: `${MW}lookLaserBlocked`
      } : {
        key: `${MW}lookLaserClosed`
      }
    }

    function PW(ww, dw) {
      const xw = [];
      for (let sw = 1; sw < gx.LASER_D; sw++) ww & 1 << dw * (gx.LASER_D - 1) + sw - 1 && xw.push(sw);
      return xw
    }
    const yW = {
      firing: `${MW}colSlotFiring`,
      ready: `${MW}colSlotReady`,
      blocked: `${MW}colSlotBlocked`,
      empty: `${MW}colSlotEmpty`,
      closed: `${MW}colSlotClosed`
    };

    function EW(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const ow = Cd(ww),
        vw = Cd(dw),
        Ow = Cd(xw),
        Ww = Ow.filter(Boolean).length,
        Sw = ow.filter(Boolean).length,
        Cw = [0, 1, 2, 3].map((ww => vw[ww] ? ow[ww] ? Ow[ww] ? sw ? "firing" : "ready" : "blocked" : (ww => PW(Kw, ww).length > 0)(ww) ? "blocked" : "empty" : "closed")),
        Hw = Cw.indexOf("blocked"),
        bw = Hw < 0 && Sw > 0 ? Cw.indexOf("empty") : -1;
      return Cw.map(((ww, dw) => {
        const xw = dw === Hw ? {
          key: `${MW}colSlotClear`
        } : dw === bw ? {
          key: `${MW}colSlotAdd`,
          params: {
            time: VW(Math.min(4, Ww + 1))
          }
        } : null;
        return {
          dir: dw,
          tone: ww,
          title: {
            key: "blocked" !== ww || ow[dw] ? yW[ww] : `${MW}colSlotGap`,
            keys: {
              dir: nW[dw]
            }
          },
          hint: xw
        }
      }))
    }

    function fW(ww) {
      var dw;
      return "noPower" === ww.baf2ColState && ww.baf2ColRxState ? sW({
        baf2RxState: ww.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (dw = ww.baf2ColRxHeat) && void 0 !== dw ? dw : 0
      }) : null
    }

    function JW(ww) {
      const dw = Cd(ww.baf2ColSpots).filter(Boolean).length,
        xw = Cd(ww.baf2ColLive);
      let sw = 0,
        Kw = 0;
      return Cd(ww.baf2ColLasers).forEach(((ww, dw) => {
        ww && (sw++, Kw += xw[dw] ? 0 : 1)
      })), Kw > 0 ? {
        key: `${MW}colSubSome`,
        params: {
          blocked: String(Kw),
          lasers: String(sw)
        }
      } : dw < 4 ? {
        key: `${MW}colSubSpots`,
        params: {
          lasers: String(sw),
          spots: String(dw)
        }
      } : {
        key: `${MW}colSub`,
        params: {
          lasers: String(sw)
        }
      }
    }

    function pW(ww) {
      const dw = fW(ww);
      if ("idle" === ww.baf2ColRxState && dw) return {
        key: `${MW}colState_noPowerIdle`
      };
      if (dw) return {
        key: `${MW}colState_noPowerReactor`,
        keys: {
          state: dw.label
        }
      };
      if ("noInput" !== ww.baf2ColState) return {
        key: `${MW}colState_${ww.baf2ColState}`
      };
      const xw = String(Math.max(0, gx.NOVA_SA - ww.baf2ColSa)),
        sw = String(Math.max(0, gx.NOVA_GD - ww.baf2ColGd));
      return "0" !== xw && "0" !== sw ? {
        key: `${MW}colState_noInput`,
        params: {
          sa: xw,
          gd: sw
        }
      } : "0" !== xw ? {
        key: `${MW}colState_noStarAlloy`,
        params: {
          sa: xw
        }
      } : "0" !== sw ? {
        key: `${MW}colState_noGlowDust`,
        params: {
          gd: sw
        }
      } : {
        key: `${MW}colState_running`
      }
    }

    function TW(ww) {
      return ww.baf2ColP < 0 ? `${MW}colNext` : function(ww) {
        const dw = ww.baf2ColState;
        return ww.baf2ColP >= 0 && ("blocked" === dw || "noLasers" === dw || "noPower" === dw)
      }(ww) ? `${MW}colStalled` : null === UW(ww) ? `${MW}colMaking` : `${MW}colNovaIn`
    }

    function UW(ww) {
      if (ww.baf2ColP < 0 || ww.baf2ColWant <= 0) return null;
      const dw = ww.baf2ColFocusPerS * Math.min(1, ww.baf2ColDraw / ww.baf2ColWant);
      return dw > 0 ? Math.max(0, gx.NOVA_FOCUS - ww.baf2ColP) / dw : null
    }

    function iW(ww, dw) {
      const xw = [];
      for (let sw = 1; sw <= 3; sw++) {
        const Kw = [ww[0], ww[1] - sw, ww[2]];
        if (!dw(Kw)) return xw;
        xw.push(Kw)
      }
      return []
    }

    function aW(ww, dw) {
      const xw = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let sw = 0; sw < 4; sw++) {
        const Kw = sw,
          ow = Ss(ww.focus, Kw, gx.LASER_D);
        if (ww.lasers[sw] || !ww.open[sw] || !dw(ow)) continue;
        const vw = [];
        for (let xw = 1; xw < gx.LASER_D; xw++) {
          const sw = Ss(ww.focus, Kw, xw);
          dw(sw) || vw.push(sw)
        }
        xw.supports.push(...iW(ow, dw)), 0 === vw.length ? xw.free.push(ow) : (xw.blocked.push(ow), xw.gaps.push(...vw))
      }
      return xw
    }
    const AW = gx.LASER_D - .25,
      jW = 4,
      hW = 2,
      qW = 16;
    const uW = {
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
        blendMode: VO.b.Standard,
        soft: !0
      },
      rW = {
        green: uW,
        pink: {
          ...uW,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function lW(ww, dw) {
      const xw = {
        ...dw.params
      };
      for (const [Kw, ow] of Object.entries(null !== (sw = dw.keys) && void 0 !== sw ? sw : {})) {
        var sw;
        xw[Kw] = ww(ow)
      }
      return xw
    }
    const kW = "buildAFactory2Game:",
      QW = 2 * gx.LASER_D + 1,
      RW = gx.LASER_D;

    function zW(ww) {
      return ww(`${kW}colFocusTip`, {
        need: IW(gx.NOVA_FOCUS)
      })
    }

    function eW(ww, dw) {
      return ww(dw.key, lW(ww, dw))
    }

    function GW(ww) {
      const dw = ww.getStatus();
      return {
        status: dw,
        entry: dw ? ww.entryAtRoot(dw.baf2ColAt) : void 0
      }
    }

    function FW(ww, dw) {
      return {
        left: 100 * (RW + ww) / QW + "%",
        top: 100 * (RW + dw) / QW + "%"
      }
    }

    function ZW(ww) {
      let {
        status: dw,
        entry: xw
      } = ww;
      const sw = Cd(dw.baf2ColLasers),
        Kw = Cd(dw.baf2ColSpots),
        ow = Cd(dw.baf2ColLive),
        vw = !0 === (null === xw || void 0 === xw ? void 0 : xw.on),
        Ow = gx.LASER_D,
        Ww = [];
      for (let mw = 0; mw < 4; mw++) {
        const [ww, , dw] = Ws[mw];
        if (ow[mw]) {
          const xw = 100 * (Ow - 1) / QW,
            sw = ww + dw > 0 ? 100 * (RW + 1) / QW : 100 * (RW - (Ow - 1)) / QW,
            Kw = 100 * (RW + .35) / QW,
            ow = 30 / QW,
            Sw = 0 !== ww ? {
              left: `${sw}%`,
              width: `${xw}%`,
              top: `${Kw}%`,
              height: `${ow}%`
            } : {
              top: `${sw}%`,
              height: `${xw}%`,
              left: `${Kw}%`,
              width: `${ow}%`
            };
          Ww.push((0, Yo.jsx)("i", {
            className: YK()("Baf2ColDiagramBeam", {
              Off: !vw
            }),
            style: Sw
          }, `beam${mw}`))
        }
        const xw = sw[mw] ? "Baf2ColDiagramLaser" : Kw[mw] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Ww.push((0, Yo.jsx)("i", {
          className: xw,
          style: FW(ww * Ow, dw * Ow)
        }, `spot${mw}`))
      }
      for (let mw = 0; mw < 4; mw++) {
        if (sw[mw] || !Kw[mw]) continue;
        const [ww, , xw] = Ws[mw];
        for (const sw of PW(null !== (Sw = dw.baf2ColGaps) && void 0 !== Sw ? Sw : 0, mw)) {
          var Sw;
          Ww.push((0, Yo.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: FW(ww * sw, xw * sw)
          }, `gap${mw},${sw}`))
        }
      }
      for (const [mw, , Dw] of null !== (Cw = null === xw || void 0 === xw ? void 0 : xw.blockers) && void 0 !== Cw ? Cw : []) {
        var Cw, Hw, bw;
        const ww = mw - (null !== (Hw = null === xw || void 0 === xw ? void 0 : xw.focus[0]) && void 0 !== Hw ? Hw : 0),
          dw = Dw - (null !== (bw = null === xw || void 0 === xw ? void 0 : xw.focus[2]) && void 0 !== bw ? bw : 0);
        Ww.push((0, Yo.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: FW(ww, dw)
        }, `block${ww},${dw}`))
      }
      return (0, Yo.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Ww, (0, Yo.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function XW(ww) {
      let {
        status: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), sw = Cd(dw.baf2ColLive).filter(Boolean).length;
      return (0, Yo.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: zW(xw),
          children: xw(`${kW}colLadder`)
        }), (0, Yo.jsx)("ul", {
          children: [1, 2, 3, 4].map((ww => (0, Yo.jsx)("li", {
            className: YK()({
              On: ww === sw
            }),
            children: xw(`${kW}colLadderChip`, {
              lasers: String(ww),
              time: VW(ww)
            })
          }, ww)))
        })]
      })
    }

    function BW(ww) {
      let {
        item: dw,
        held: xw,
        need: sw,
        cap: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), vw = Math.min(xw, sw);
      return (0, Yo.jsxs)("li", {
        className: YK()("Baf2ColTile", {
          Short: xw < sw
        }),
        children: [(0, Yo.jsx)(LW, {
          item: dw
        }), (0, Yo.jsx)("b", {
          className: "Baf2ColTileValue",
          children: ow(`${kW}colOutOf`, {
            amount: String(vw),
            cap: String(sw)
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Yo.jsx)("i", {
            style: {
              width: 100 * vw / sw + "%"
            }
          })
        }), xw > sw && (0, Yo.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: ow(`${kW}colIntakeHeld`, {
            amount: String(xw),
            cap: String(Kw)
          })
        })]
      })
    }

    function LW(ww) {
      let {
        item: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)();
      return (0, Yo.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, ZK.h)(xw, dw)
        })]
      })
    }

    function gW(ww) {
      switch (ww.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function wS(ww) {
      var dw, xw, Kw;
      let {
        store: ow,
        close: vw
      } = ww;
      const {
        t: Ow
      } = (0, nK.I)(), Ww = Ev(), {
        status: Sw,
        entry: Cw
      } = function(ww) {
        const [dw, xw] = (0, sw.useState)((() => GW(ww)));
        return (0, sw.useEffect)((() => (xw(GW(ww)), ww.subscribe((() => {
          xw(GW(ww))
        })))), [ww]), dw
      }(ow), [Hw, bw] = (0, sw.useState)(null), mw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2ColHold;
      (0, sw.useEffect)((() => {
        bw(null)
      }), [mw]);
      const Dw = (0, sw.useRef)({
          p: -1,
          n: 0
        }),
        Yw = null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.baf2ColP) && void 0 !== dw ? dw : -1;
      Yw < Dw.current.p && Dw.current.n++, Dw.current.p = Yw;
      const tw = (0, sw.useRef)(null),
        [Mw] = (0, sw.useState)((() => {
          return (ww = ow.heldAtOpen()) === xs || ww === ss ? {
            key: `${MW}colBeltItIn`,
            item: ww
          } : null;
          var ww
        }));
      if (!Sw) return null;
      const nw = Sw.baf2ColMember,
        Vw = Sw.baf2ColP >= 0,
        Iw = function(ww, dw) {
          if (ww.baf2ColP >= 0 && ww.baf2ColDraw > 0) {
            const dw = ww.baf2ColWant > 0 ? Math.min(1, ww.baf2ColDraw / ww.baf2ColWant) : 0;
            return {
              focus: ww.baf2ColFocusPerS * dw,
              draw: ww.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ww.baf2ColState && dw && dw.draw > 0 ? {
            ...dw,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Sw, tw.current);
      tw.current = Iw.draw > 0 ? Iw : null;
      const Nw = "slowed" === Sw.baf2ColState || "noPower" === Sw.baf2ColState,
        Pw = UW(Sw),
        yw = null !== Hw && void 0 !== Hw ? Hw : Sw.baf2ColHold,
        Ew = function(ww) {
          var dw, xw;
          return "idle" === ww.baf2ColRxState ? null : null !== (dw = null === (xw = fW(ww)) || void 0 === xw ? void 0 : xw.fix) && void 0 !== dw ? dw : null
        }(Sw),
        fw = null === Ew && null === Mw ? function(ww) {
          var dw;
          const xw = ww.baf2ColSentTo;
          if (!xw) return null;
          const sw = null !== (dw = ww.baf2ColSentHeld) && void 0 !== dw ? dw : null;
          return {
            key: null === sw ? `${MW}colNovaSentToMachine` : `${MW}colNovaSentTo`,
            target: xw,
            held: sw
          }
        }(Sw) : null,
        Jw = Vw ? Ow(`${kW}colFocusOf`, {
          focus: IW(Sw.baf2ColP),
          need: IW(gx.NOVA_FOCUS)
        }) : null;
      return (0, Yo.jsx)(bv.d, {
        close: vw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Yo.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Yo.jsx)(IK.e, {
                  itemName: ws,
                  amount: 0
                })
              }), (0, Yo.jsxs)("div", {
                children: [(0, Yo.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, ZK.h)(Ow, ws)
                }), (0, Yo.jsx)("p", {
                  children: eW(Ow, JW(Sw))
                })]
              })]
            }), (0, Yo.jsx)(mv.i, {
              onClick: vw
            })]
          }), (0, Yo.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Yo.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Yo.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Yo.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Ow(TW(Sw), {
                    time: null === Pw ? "" : mo(Ow, Pw)
                  })
                }), (0, Yo.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Yo.jsx)("i", {
                    style: {
                      width: (Vw ? 100 * Sw.baf2ColP / gx.NOVA_FOCUS : 0) + "%"
                    }
                  }, Dw.current.n)
                }), (0, Yo.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Yo.jsxs)("span", {
                    title: zW(Ow),
                    children: [(0, Yo.jsx)("b", {
                      children: IW(Iw.focus)
                    }), " ", Ow(`${kW}colFocusPerS`)]
                  }), (0, Yo.jsxs)("span", {
                    className: YK()("Baf2ColDraw", {
                      Short: Nw
                    }),
                    children: [(0, Yo.jsx)(VK.b, {
                      name: "bolt"
                    }), Nw ? Ow(`${kW}colDrawOf`, {
                      draw: IW(Sw.baf2ColDraw),
                      want: IW(Sw.baf2ColWant)
                    }) : Ow(`${kW}colPowerPerS`, {
                      rate: IW(Iw.draw)
                    })]
                  }), null !== Jw && (0, Yo.jsx)("span", {
                    className: "Soft",
                    children: Jw
                  })]
                })]
              }), (0, Yo.jsx)("p", {
                className: YK()("Baf2ColState", gW(Sw)),
                children: eW(Ow, pW(Sw))
              }), null !== Ew && (0, Yo.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ow(Ew)
              }), null === Ew && null !== Mw && (0, Yo.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ow(Mw.key, {
                  item: (0, ZK.h)(Ow, Mw.item)
                })
              }), fw && (0, Yo.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ow(fw.key, {
                  target: (0, ZK.h)(Ow, fw.target),
                  amount: String(null !== (xw = fw.held) && void 0 !== xw ? xw : 0)
                })
              }), (0, Yo.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Yo.jsx)(BW, {
                  item: xs,
                  held: Sw.baf2ColSa,
                  need: gx.NOVA_SA,
                  cap: gx.SA_CAP
                }), (0, Yo.jsx)(BW, {
                  item: ss,
                  held: Sw.baf2ColGd,
                  need: gx.NOVA_GD,
                  cap: gx.GD_CAP
                }), (0, Yo.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Yo.jsx)(LW, {
                    item: "Nova Matter"
                  }), (0, Yo.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Ow(`${kW}colNovaHeld`, {
                      amount: String(Sw.baf2ColOut),
                      cap: String(gx.OUT_CAP)
                    })
                  }), nw && (0, Yo.jsx)(mv.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === Sw.baf2ColOut,
                    onClick: () => {
                      Ww.send(bd, {
                        baf2ColAt: Sw.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Ow(`${kW}colTake`)
                  })]
                })]
              }), nw && (0, Yo.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": yw,
                className: YK()("Baf2ColHold", {
                  On: yw
                }),
                onClick: ww => {
                  ww.detail > 0 && ww.currentTarget.blur(), bw(!yw), Ww.send(bd, {
                    baf2ColAt: Sw.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !yw
                  })
                },
                children: [(0, Yo.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Yo.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Yo.jsx)("b", {
                    children: Ow(`${kW}colHold`)
                  }), (0, Yo.jsx)("span", {
                    children: Ow(`${kW}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Yo.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Yo.jsx)(ZW, {
                status: Sw,
                entry: Cw
              }), (0, Yo.jsx)("ul", {
                className: "Baf2ColSlots",
                children: EW(Sw.baf2ColLasers, Sw.baf2ColSpots, Sw.baf2ColLive, Iw.beamsOn, null !== (Kw = Sw.baf2ColGaps) && void 0 !== Kw ? Kw : 0).map((ww => (0, Yo.jsxs)("li", {
                  className: ww.tone,
                  children: [(0, Yo.jsx)("b", {
                    children: eW(Ow, ww.title)
                  }), null !== ww.hint && (0, Yo.jsx)("span", {
                    children: eW(Ow, ww.hint)
                  })]
                }, ww.dir)))
              }), (0, Yo.jsx)(XW, {
                status: Sw
              })]
            })]
          })]
        })
      })
    }
    const dS = "buildAFactory2Game:",
      xS = 36e5,
      sS = 864e5;

    function KS(ww, dw, xw) {
      return Math.max(0, Math.ceil((ww + dw - Math.max(xw, ww)) / 1e3))
    }

    function oS(ww) {
      return ww.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function vS(ww) {
      return "Homestead" === ww
    }

    function OS(ww) {
      return function(ww) {
        let dw = 0;
        for (const xw of ww) {
          const ww = /^Island ([1-9]\d{0,5})$/.exec(xw);
          ww && (dw = Math.max(dw, Number(ww[1])))
        }
        return `Island ${dw+1}`
      }(ww.map((ww => ww.baf2IslandName)))
    }

    function WS(ww, dw) {
      return function(ww) {
        return `${dS}islandsBlocked${ww[0].toUpperCase()}${ww.slice(1)}`
      }("degraded" === ww && 0 === dw ? "stuck" : ww)
    }

    function SS(ww) {
      return ww.filter((ww => {
        var dw;
        return !ww.baf2IslandActive && void 0 === ww.baf2IslandUnreadable && void 0 === (null === (dw = ww.baf2IslandCoop) || void 0 === dw ? void 0 : dw.baf2CoopState)
      })).length
    }

    function CS(ww) {
      return "coopMoving" === ww || "coopUnreachable" === ww
    }

    function HS(ww, dw) {
      const xw = dw > 0;
      return {
        change: null === ww && !xw,
        switch: (null === ww || "degraded" === ww || CS(ww)) && !xw,
        rename: "loading" !== ww && "degraded" !== ww && "stuck" !== ww
      }
    }

    function bS(ww, dw) {
      return void 0 === ww || "corrupt" === ww && dw
    }
    const mS = JK.b + 15e3;

    function DS(ww, dw, xw) {
      if (null !== ww && void 0 !== ww && ww.untilGone) {
        var sw;
        return !("dismiss" === ww.untilGone && void 0 === (null === (sw = dw.baf2IslandCoop) || void 0 === sw ? void 0 : sw.baf2CoopState)) && xw - ww.atMs < mS
      }
      return void 0 !== ww && xw - ww.atMs < JK.b && dw.baf2IslandName === ww.from
    }

    function YS(ww) {
      return "core" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.core : "islands" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.backToCore : void 0
    }

    function tS(ww) {
      return `\0${ww}\0`
    }

    function cS(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const ow of Object.keys(xw)) sw[ow] = tS(ow);
      let Kw = Object.keys(sw).length > 0 ? ww(dw, sw) : ww(dw);
      for (const [ow, vw] of Object.entries(xw)) Kw = Kw.split(tS(ow)).join(vw);
      return Kw
    }

    function MS(ww, dw) {
      return ww ? dw ? "enabled" : "disabled" : "hidden"
    }
    const nS = {
      removed: `${dS}islandsCoopRemoved`,
      deleted: `${dS}islandsCoopDeleted`,
      notReady: `${dS}islandsCoopNotReady`,
      gone: `${dS}islandsCoopGone`
    };

    function VS(ww) {
      var dw;
      return "member" !== (null === (dw = ww.baf2IslandCoop) || void 0 === dw ? void 0 : dw.baf2CoopRole) && "newer" !== ww.baf2IslandUnreadable
    }

    function IS(ww, dw, xw, sw, Kw, ow) {
      const vw = ww.baf2IslandActive,
        Ow = ww.baf2IslandUnreadable,
        Ww = ww.baf2IslandCoop,
        Sw = function(ww, dw, xw) {
          return {
            switch: ww.switch && void 0 === dw,
            delete: ww.change && bS(dw, xw)
          }
        }(dw, Ow, sw),
        Cw = vw && void 0 !== Ww && void 0 === Ww.baf2CoopState && "coopUnreachable" === ow,
        Hw = {
          switch: MS((!vw || Cw) && void 0 === Ow, Cw || Sw.switch),
          switchLabel: Cw ? "tryAgain" : "switch",
          rename: MS(!0, dw.rename),
          delete: MS(!vw, Sw.delete),
          deleteWaits: !vw && bS(Ow, sw),
          people: MS(void 0 !== ww.baf2IslandInvitable || Kw && vw && void 0 === Ow && void 0 === Ww, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        bw = !vw && Sw.delete;
      if (void 0 === Ww) return xw ? {
        ...Hw,
        delete: MS(!vw, !1),
        deleteWaits: !1,
        note: bw ? {
          key: `${dS}islandsCoopKeepOwn`
        } : null
      } : Hw;
      const mw = Ww.baf2CoopState,
        Dw = Ww.baf2CoopMembers.length > 1,
        Yw = {
          ...Hw,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== mw && "member" === Ww.baf2CoopRole) return {
        ...Yw,
        dismiss: MS(!0, dw.rename),
        note: {
          key: nS[mw],
          names: {
            owner: Ww.baf2CoopOwner
          }
        }
      };
      if (void 0 !== mw) {
        let ww = {
          key: `${dS}islandsCoopOwnLost`
        };
        return bw && Dw ? ww = {
          key: `${dS}islandsCoopDeleteMembers`
        } : bw && xw && (ww = {
          key: `${dS}islandsCoopKeepOwn`
        }), {
          ...Yw,
          delete: MS(!vw, Sw.delete && !Dw && !xw),
          deleteWaits: Hw.deleteWaits && !Dw && !xw,
          note: ww
        }
      }
      if ("member" === Ww.baf2CoopRole) return {
        ...Hw,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: MS(!0, vw ? dw.switch : dw.rename)
      };
      const tw = Ww.baf2CoopManageHere;
      let Mw = null;
      var nw;
      tw || vw ? bw && Dw ? Mw = {
        key: `${dS}islandsCoopDeleteMembers`
      } : bw && xw && (Mw = {
        key: `${dS}islandsCoopKeepOwn`
      }) : Mw = {
        key: null !== (nw = Ww.baf2CoopLeft) && void 0 !== nw && nw.length ? `${dS}islandsCoopManageThereClaim` : `${dS}islandsCoopManageThere`
      };
      return {
        ...Hw,
        rename: MS(!0, dw.rename && tw),
        delete: MS(!vw, Sw.delete && !Dw && !xw),
        deleteWaits: Hw.deleteWaits && !Dw && !xw,
        people: "enabled",
        peopleLabel: "players",
        unshare: MS(tw && vw && !Dw, dw.change),
        remove: tw,
        note: Mw
      }
    }

    function NS(ww) {
      var dw;
      const xw = ww.baf2IslandCoop;
      if ("owner" !== (null === xw || void 0 === xw ? void 0 : xw.baf2CoopRole) || void 0 !== xw.baf2CoopState || null === (dw = xw.baf2CoopLeft) || void 0 === dw || !dw.length) return null;
      const sw = ww.baf2IslandActive && xw.baf2CoopManageHere;
      return {
        left: xw.baf2CoopLeft,
        claim: sw,
        goThere: !sw && xw.baf2CoopManageHere
      }
    }

    function PS(ww) {
      return ww.baf2CoopMembers.length >= ww.baf2CoopMax
    }

    function yS(ww, dw, xw) {
      return void 0 !== ww && dw < ww.answer && xw - ww.atMs < JK.b
    }
    const ES = "buildAFactory2Game:";

    function fS(ww, dw) {
      return {
        onKeyDown: xw => {
          xw.stopPropagation(), xw.nativeEvent.isComposing || 229 === xw.nativeEvent.keyCode || ("Enter" === xw.key ? (xw.preventDefault(), ww()) : "Escape" === xw.key && (xw.preventDefault(), dw()))
        }
      }
    }

    function JS(ww) {
      return {
        onKeyDown: dw => {
          "Escape" !== dw.key || dw.nativeEvent.isComposing || (dw.preventDefault(), dw.stopPropagation(), ww())
        }
      }
    }

    function pS(ww) {
      ww.currentTarget.select()
    }

    function TS(ww, dw) {
      (0, sw.useEffect)((() => {
        var xw;
        ww && (null === (xw = dw.current) || void 0 === xw || xw.scrollIntoView({
          block: "nearest"
        }))
      }), [ww, dw])
    }

    function US(ww) {
      const [dw, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        const dw = document.querySelector(".UiRequests"),
          sw = ww.current;
        if (!dw || !sw || "undefined" === typeof ResizeObserver) return;
        const Kw = () => {
          const ww = dw.getBoundingClientRect(),
            Kw = sw.getBoundingClientRect(),
            ow = sw.parentElement,
            vw = ow && parseFloat(getComputedStyle(ow).paddingTop) || 0,
            Ow = function(ww, dw, xw, sw) {
              if (!ww || ww.height <= 0 || ww.right <= dw.left || ww.left >= dw.right) return null;
              const Kw = Math.max(sw, ww.bottom + 8);
              return {
                marginTop: Math.round(Kw - sw),
                maxHeight: Math.max(0, Math.floor(xw - Kw - sw))
              }
            }(ww, Kw, window.innerHeight, vw);
          xw((ww => (null === ww || void 0 === ww ? void 0 : ww.marginTop) === (null === Ow || void 0 === Ow ? void 0 : Ow.marginTop) && (null === ww || void 0 === ww ? void 0 : ww.maxHeight) === (null === Ow || void 0 === Ow ? void 0 : Ow.maxHeight) ? ww : Ow))
        };
        Kw();
        const ow = new ResizeObserver(Kw);
        return ow.observe(dw), window.addEventListener("resize", Kw), () => {
          ow.disconnect(), window.removeEventListener("resize", Kw)
        }
      }), [ww]), dw
    }

    function iS() {
      (0, sw.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function aS(ww) {
      (0, sw.useEffect)((() => {
        var dw;
        null === (dw = ww.current) || void 0 === dw || dw.focus()
      }), [ww])
    }

    function AS(ww) {
      const [dw, xw] = (0, sw.useState)(Date.now);
      return (0, sw.useEffect)((() => {
        const dw = window.setInterval((() => {
          xw(Date.now())
        }), ww);
        return () => {
          window.clearInterval(dw)
        }
      }), [ww]), dw
    }

    function jS(ww) {
      let {
        tier: dw,
        t: xw
      } = ww;
      const {
        kind: sw,
        short: Kw
      } = tw(dw), ow = mw(dw, Dw), vw = xw(`${ES}${ow.key}`, {
        ...ow.params,
        name: xw(`${ES}${Mw(dw).nameKey}`)
      });
      return (0, Yo.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Yo.jsx)("span", {
          className: YK()("Baf2IslandTierPip", {
            Stage: "tier" !== sw
          }),
          "aria-hidden": "true",
          children: Kw
        }), vw]
      })
    }

    function hS(ww) {
      let {
        note: dw,
        className: xw,
        t: sw
      } = ww;
      return (0, Yo.jsx)("p", {
        className: YK()("Baf2IslandNote", xw),
        children: cS(sw, dw.key, dw.names, dw.params)
      })
    }
    const qS = "buildAFactory2Game:";

    function uS(ww) {
      let {
        message: dw,
        arrivedAtMs: xw,
        close: Kw,
        leave: ow
      } = ww;
      const vw = Ev(),
        {
          t: Ow
        } = (0, nK.I)(),
        Ww = AS(1e3),
        Sw = (0, sw.useRef)(null);
      iS(), (0, sw.useEffect)((() => {
        var ww;
        null === (ww = Sw.current) || void 0 === ww || ww.focus()
      }), []);
      const Cw = KS(xw, dw.baf2TransferInMs, Ww),
        Hw = xw + dw.baf2TransferInMs - 1e3,
        [bw, mw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        const ww = window.setTimeout((() => {
          mw(Hw)
        }), Math.max(0, Hw - Date.now()));
        return () => {
          window.clearTimeout(ww)
        }
      }), [Hw]);
      const Dw = bw === Hw || Ww >= Hw,
        Yw = dw.baf2TransferIsland,
        tw = dw.baf2TransferOwner;
      return (0, Yo.jsx)(bv.d, {
        close: Kw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Yo.jsxs)("section", {
          ref: Sw,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === tw ? cS(Ow, `${qS}islandsTransferOwn`, {
                  island: Yw
                }) : cS(Ow, `${qS}islandsTransfer`, {
                  island: Yw,
                  owner: tw
                })
              }), (0, Yo.jsx)("p", {
                children: Dw ? Ow(`${qS}islandsTransferNow`) : Ow(`${qS}islandsTransferIn`, {
                  time: mo(Ow, Cw)
                })
              })]
            }), (0, Yo.jsx)(mv.i, {
              ariaLabel: Ow(`${qS}islandsClose`),
              onClick: Kw
            })]
          }), !Dw && (0, Yo.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Yo.jsx)("p", {
              className: "Baf2TransferNote",
              children: Ow(`${qS}islandsTransferNote`)
            }), (0, Yo.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Yo.jsx)(mv.f, {
                onClick: () => {
                  vw.send(sd, {
                    baf2CoopAction: "stay"
                  }), ow()
                },
                children: Ow(`${qS}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var rS = xw(2038),
      lS = xw(1485),
      kS = xw.n(lS);
    const QS = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const RS = "buildAFactory2Game:",
      zS = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function eS(ww, dw, xw) {
      return void 0 === dw ? xw : "string" === typeof dw ? dw : Array.isArray(dw) ? dw.map((dw => "string" === typeof dw ? dw : "translationKey" in dw ? ww(dw.translationKey) : "")).join("") : ww(dw.translationKey)
    }

    function GS(ww) {
      const dw = {};
      for (const [xw, sw] of Object.entries(null !== ww && void 0 !== ww ? ww : {})) dw[xw] = sw < 0 ? bo(sw) : sw.toLocaleString("en-US");
      return dw
    }

    function FS(ww, dw) {
      const xw = dw ? "touch" : "mouse";
      return {
        use: ww(`${RS}lookUse_${xw}`),
        Use: ww(`${RS}lookUseStart_${xw}`)
      }
    }
    const ZS = (0, sw.memo)((function(ww) {
      let {
        item: dw
      } = ww;
      return (0, Yo.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Yo.jsx)(IK.e, {
          itemName: dw,
          amount: 0
        })
      })
    }));

    function XS(ww) {
      let {
        label: dw,
        percent: xw,
        progress: sw
      } = ww;
      return (0, Yo.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${dw}: ${sw}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": xw,
          children: (0, Yo.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${xw}%`
            }
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: sw
        })]
      })
    }

    function BS(ww) {
      let {
        chips: dw
      } = ww;
      return (0, Yo.jsx)("span", {
        className: "Baf2QuestChips",
        children: dw.map((ww => {
          let [dw, xw, sw] = ww;
          const Kw = xw >= sw;
          return (0, Yo.jsxs)("span", {
            className: YK()("Baf2QuestChip", {
              Met: Kw
            }),
            children: [(0, Yo.jsx)(ZS, {
              item: dw
            }), (0, Yo.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Kw ? `\u2713${sw}` : `${xw}/${sw}`
            })]
          }, dw)
        }))
      })
    }

    function LS(ww, dw) {
      const {
        key: xw,
        params: sw
      } = mw(dw, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ww(`${RS}${xw}`, {
        ...sw,
        name: ww(`${RS}${Mw(dw).nameKey}`)
      })
    }

    function gS(ww) {
      let {
        core: dw,
        t: xw
      } = ww;
      const [sw, Kw] = dw, ow = Kw > 0 ? Math.floor(100 * sw / Kw) : 100;
      return (0, Yo.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": xw(`${RS}questCoreLabel`, {
          have: String(sw),
          need: String(Kw)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ow,
        children: [(0, Yo.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: xw(`${RS}questCore`, {
            percent: String(ow)
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Yo.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${ow}%`
            }
          })
        })]
      })
    }

    function wC(ww) {
      let {
        rows: dw,
        t: xw
      } = ww;
      const sw = dw.filter((ww => ww.done)).length;
      return (0, Yo.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": xw(`${RS}questStepsProgress`, {
          done: String(sw),
          total: String(dw.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": dw.length,
        "aria-valuenow": sw,
        children: dw.map((ww => (0, Yo.jsx)("span", {
          className: YK()("Baf2QuestSegment", {
            Done: ww.done,
            Current: ww.current
          })
        }, ww.id)))
      })
    }
    const dC = (0, sw.memo)(sC, xC);

    function xC(ww, dw) {
      const xw = xw => ww.view.itemNames[xw] === dw.view.itemNames[xw];
      return ww.t === dw.t && ww.extra === dw.extra && (null === ww.row.item || xw(ww.row.item)) && ww.row.madeFor.every(xw) && ww.row.also.every(xw) && kS()(ww.row, dw.row)
    }

    function sC(ww) {
      let {
        row: dw,
        view: xw,
        t: sw,
        extra: Kw
      } = ww;
      const {
        isTouchScreen: ow
      } = (0, CK.o)(["isTouchScreen"]), vw = dw.item ? function(ww, dw, xw) {
        return 1 !== xw && QS.has(ww) ? MK(dw) : null
      }(dw.key, dw.item, dw.total) : null, Ow = vw ? sw(vw) : dw.item ? eS(sw, xw.itemNames[dw.item], dw.item) : "", Ww = dw.also.map((ww => eS(sw, xw.itemNames[ww], ww))), Sw = Ww.join(", "), Cw = function(ww, dw) {
        var xw;
        return dw.length < 2 ? null !== (xw = dw[0]) && void 0 !== xw ? xw : "" : ww(`${RS}listAnd`, {
          rest: dw.slice(0, -1).join(ww(`${RS}listComma`)),
          last: dw[dw.length - 1]
        })
      }(sw, [Ow, ...Ww]), Hw = sw(`${RS}${dw.key}`, {
        ...FS(sw, ow),
        ...GS(dw.params),
        item: Ow,
        also: Sw,
        itemList: Cw,
        total: String(dw.total)
      }), [bw, ...mw] = Hw.split("\n"), Dw = dw.total > 1 && !dw.done && !dw.away;
      return (0, Yo.jsxs)("li", {
        className: YK()("Baf2QuestStep", {
          Done: dw.done,
          Current: dw.current,
          JustFinished: dw.justFinished,
          Away: dw.away
        }),
        children: [!dw.done && null !== dw.item && (0, Yo.jsx)(ZS, {
          item: dw.item
        }), (dw.done || null === dw.item) && (0, Yo.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: dw.done ? "\u2713" : "\u25cb"
        }), (0, Yo.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Yo.jsx)("strong", {
            children: bw
          }), mw.length > 0 && (0, Yo.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: mw.join(" ")
          }), !dw.done && dw.madeFor.length > 0 && (0, Yo.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: sw("buildAFactory2Game:questRowFor", {
              items: dw.madeFor.map((ww => eS(sw, xw.itemNames[ww], ww))).join(" \u2192 ")
            })
          }), Dw && (0, Yo.jsx)(XS, {
            label: bw,
            percent: Math.round(100 * dw.amount / dw.total),
            progress: `${dw.amount.toLocaleString("en-US")}/${dw.total.toLocaleString("en-US")}`
          }), !dw.done && !dw.away && dw.chips && dw.chips.length > 0 && (0, Yo.jsx)(BS, {
            chips: dw.chips
          }), Kw]
        })]
      })
    }
    const KC = "buildAFactory2Game:",
      oC = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      vC = {
        on: `${KC}tutorialButtonOn`,
        hud: `${KC}tutorialButtonHud`,
        off: `${KC}tutorialButtonOff`
      },
      OC = {
        on: `${KC}tutorialPickedOn`,
        hud: `${KC}tutorialPickedHud`,
        off: `${KC}tutorialPickedOff`
      };
    class WC {
      constructor(ww, dw, xw) {
        this.requests = ww, this.quests = dw, this.toasts = xw
      }
      next() {
        const ww = function(ww) {
            return Tw[(Tw.indexOf(ww) + 1) % Tw.length]
          }(this.quests.get().tutorial),
          dw = this.quests.setTutorial(ww);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ww,
          baf2TutorialSeq: dw
        }), this.toasts.show({
          baf2ToastText: [(0, Rw.Wc)({
            translationKey: OC[ww]
          }, Rw.w.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function SC(ww, dw) {
      let [xw, sw] = dw;
      return ww(`${RS}${xw}`, GS(sw))
    }

    function CC(ww) {
      let [dw, xw] = ww;
      return dw + JSON.stringify(xw)
    }

    function HC(ww) {
      let {
        goal: dw,
        t: xw
      } = ww;
      return dw ? (0, Yo.jsx)("span", {
        className: "Baf2BookGoal",
        children: xw(`${RS}${dw}`)
      }) : null
    }

    function bC(ww) {
      let {
        view: dw,
        t: xw
      } = ww;
      if (!dw.name) return null;
      const sw = hK(dw.rows);
      return (0, Yo.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: xw(`${RS}currentQuest`)
        }), (0, Yo.jsx)("strong", {
          className: "Baf2BookTitle",
          children: SC(xw, dw.name)
        }), (0, Yo.jsx)(HC, {
          goal: dw.goal,
          t: xw
        }), sw.length > 1 && (0, Yo.jsx)(wC, {
          rows: sw,
          t: xw
        }), (0, Yo.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: dw.rows.map((ww => (0, Yo.jsx)(dC, {
            row: ww,
            view: dw,
            t: xw
          }, ww.id)))
        }), dw.reward && (0, Yo.jsxs)("span", {
          className: "Baf2BookReward",
          children: [xw(`${RS}questReward`), (0, Yo.jsx)(ZS, {
            item: dw.reward
          }), eS(xw, dw.itemNames[dw.reward], dw.reward)]
        })]
      })
    }

    function mC(ww) {
      let {
        quest: dw,
        upcoming: xw,
        t: sw
      } = ww;
      return (0, Yo.jsxs)("li", {
        className: YK()("Baf2BookQuest", {
          Done: dw[3],
          Upcoming: xw
        }),
        children: [(0, Yo.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: dw[3] ? "\u2713" : "\u25cb"
        }), (0, Yo.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Yo.jsx)("strong", {
            className: "Baf2BookTitle",
            children: SC(sw, dw)
          }), (0, Yo.jsx)(HC, {
            goal: dw[2],
            t: sw
          })]
        })]
      })
    }

    function DC(ww) {
      let {
        done: dw,
        total: xw,
        t: sw
      } = ww;
      const Kw = xw > 0 ? Math.round(100 * dw / xw) : 0,
        ow = sw(`${RS}questBookChapterProgress`, {
          done: String(dw),
          total: String(xw)
        });
      return (0, Yo.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": ow,
          "aria-valuemin": 0,
          "aria-valuemax": xw,
          "aria-valuenow": dw,
          children: (0, Yo.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Kw}%`
            }
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2BookProgressText",
          children: ow
        })]
      })
    }

    function YC(ww) {
      let {
        view: dw,
        tier: xw,
        quests: sw,
        t: Kw
      } = ww;
      const ow = xw === dw.tier,
        vw = (null !== sw && void 0 !== sw ? sw : []).filter((ww => !ww[4])),
        Ow = (null !== sw && void 0 !== sw ? sw : []).filter((ww => ww[4])),
        Ww = vw.filter((ww => ww[3])).length,
        Sw = ow && dw.name ? CC(dw.name) : null,
        Cw = vw.findIndex((ww => !ww[3] && CC(ww) === Sw));
      return (0, Yo.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Yo.jsx)("h3", {
            children: LS(Kw, xw)
          }), vw.length > 0 && (0, Yo.jsx)(DC, {
            done: Ww,
            total: vw.length,
            t: Kw
          }), ow && dw.core && (0, Yo.jsx)(gS, {
            core: dw.core,
            t: Kw
          })]
        }), (0, Yo.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === sw && ow && (0, Yo.jsx)(bC, {
            view: dw,
            t: Kw
          }), vw.map(((ww, xw) => xw === Cw ? (0, Yo.jsx)(bC, {
            view: dw,
            t: Kw
          }, CC(ww)) : (0, Yo.jsx)(mC, {
            quest: ww,
            upcoming: !ww[3],
            t: Kw
          }, CC(ww))))]
        }), ow && dw.side && (0, Yo.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Yo.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Kw(`${RS}questSide`)
          }), (0, Yo.jsx)("strong", {
            className: "Baf2BookTitle",
            children: SC(Kw, dw.side.name)
          }), (0, Yo.jsx)(HC, {
            goal: dw.side.goal,
            t: Kw
          }), (0, Yo.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Yo.jsx)(dC, {
              row: dw.side.row,
              view: dw,
              t: Kw
            })
          })]
        }), Ow.length > 0 && (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Kw(`${RS}questBookSidesDone`)
          }), (0, Yo.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Ow.map((ww => (0, Yo.jsx)(mC, {
              quest: ww,
              upcoming: !1,
              t: Kw
            }, CC(ww))))
          })]
        })]
      })
    }

    function tC(ww) {
      var dw, xw, ow;
      let {
        store: vw,
        tutorial: Ow,
        close: Ww
      } = ww;
      const {
        t: Sw
      } = (0, nK.I)(), Hw = (0, rS.j)(pK, vw.get()), bw = null !== (dw = Hw.tier) && void 0 !== dw ? dw : 1, [mw, Dw] = (0, sw.useState)(null), Mw = (null === mw || void 0 === mw ? void 0 : mw.at) === bw ? mw.tier : bw, nw = (0, sw.useRef)(null), Vw = null !== Hw.chapters;
      (0, sw.useEffect)((() => {
        var ww;
        nw.current && (nw.current.scrollTop = 0);
        const dw = null === (ww = nw.current) || void 0 === ww ? void 0 : ww.querySelector(".Baf2BookQuest.Current");
        if (nw.current && dw) {
          const ww = dw.getBoundingClientRect().bottom - nw.current.getBoundingClientRect().bottom;
          ww > 0 && (nw.current.scrollTop += Math.min(ww, dw.getBoundingClientRect().top - nw.current.getBoundingClientRect().top))
        }
      }), [Mw, Vw]);
      const Iw = null === (xw = Hw.chapters) || void 0 === xw ? void 0 : xw.find((ww => {
        let [dw] = ww;
        return dw === Mw
      }));
      return (0, Yo.jsx)(bv.d, {
        close: Ww,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: zS,
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Sw(`${RS}questBookTitle`)
            }), (0, Yo.jsx)(mv.m, {
              className: "Baf2BookTutorialButton",
              disabled: !Hw.tutorialKnown,
              ariaLabel: Sw(vC[Hw.tutorial]),
              title: Sw(vC[Hw.tutorial]),
              onClick: () => {
                Ow.next()
              },
              children: (0, Yo.jsx)(VK.b, {
                name: oC[Hw.tutorial]
              })
            }), (0, Yo.jsx)(mv.i, {
              onClick: Ww
            })]
          }), (0, Yo.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Sw(`${RS}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Kw.slice(0, Cw()).map(((ww, dw) => {
              const xw = dw + 1,
                {
                  kind: sw,
                  short: Kw
                } = tw(xw),
                ow = Yw(xw, bw),
                vw = ow ? Sw(`${RS}coreAtomicHidden`) : LS(Sw, xw);
              return (0, Yo.jsx)("li", {
                children: (0, Yo.jsx)("button", {
                  type: "button",
                  className: YK()({
                    Stage: "tier" !== sw,
                    Atomic: "atomic" === sw,
                    Current: xw === bw,
                    Selected: xw === Mw
                  }),
                  disabled: xw > bw,
                  "aria-pressed": xw === Mw,
                  "aria-label": vw,
                  title: ow ? void 0 : vw,
                  onClick: () => {
                    Dw({
                      tier: xw,
                      at: bw
                    })
                  },
                  children: ow ? "?" : Kw
                })
              }, ww.nameKey)
            }))
          }), (0, Yo.jsxs)("div", {
            ref: nw,
            className: "Baf2BookBody",
            children: [AK(Hw) && Mw === bw && (0, Yo.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Sw(`${RS}questBookAllDone`)
            }), (0, Yo.jsx)(YC, {
              view: Hw,
              tier: Mw,
              quests: null !== (ow = null === Iw || void 0 === Iw ? void 0 : Iw[1]) && void 0 !== ow ? ow : null,
              t: Sw
            })]
          })]
        })
      })
    }
    const cC = "buildAFactory2Game:";

    function MC(ww) {
      let {
        tiers: dw,
        from: xw,
        tier: sw,
        shown: Kw,
        QD: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ow = dw.map(((ww, dw) => {
        const Ow = xw + dw,
          {
            kind: Ww,
            short: Sw
          } = tw(Ow),
          Cw = Yw(Ow, sw);
        return (0, Yo.jsx)("li", {
          children: (0, Yo.jsx)("button", {
            type: "button",
            className: YK()({
              Stage: "tier" !== Ww,
              Silhouette: Cw,
              Reached: Ow <= sw,
              Current: Ow === sw,
              Next: Ow === sw + 1,
              Selected: Ow === Kw
            }),
            disabled: Cw,
            "aria-pressed": Ow === Kw,
            "aria-label": Cw ? vw(`${cC}coreAtomicHidden`) : void 0,
            title: Cw ? void 0 : vw(`${cC}${ww.nameKey}`),
            onClick: () => {
              ow(Ow)
            },
            children: Cw ? "?" : Sw
          })
        }, ww.nameKey)
      }));
      return (0, Yo.jsx)(Yo.Fragment, {
        children: Ow
      })
    }

    function nC(ww) {
      let {
        id: dw,
        label: xw,
        tiers: sw,
        from: Kw,
        ...ow
      } = ww;
      return (0, Yo.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Yo.jsx)("span", {
          id: dw,
          className: "Baf2CoreLadderLabel",
          children: xw
        }), (0, Yo.jsx)("ol", {
          "aria-labelledby": dw,
          children: (0, Yo.jsx)(MC, {
            ...ow,
            tiers: sw,
            from: Kw
          })
        })]
      })
    }

    function VC(ww) {
      const {
        t: dw
      } = (0, nK.I)(), xw = Kw.findIndex((ww => void 0 !== ww.stage)), sw = Kw.findIndex((ww => void 0 !== ww.reactorTier)), ow = xw < 0 ? Kw : Kw.slice(0, xw), vw = xw < 0 ? [] : Kw.slice(xw, sw < 0 ? void 0 : sw), Ww = sw < 0 || !Ow() ? [] : Kw.slice(sw);
      return (0, Yo.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Yo.jsx)(nC, {
          ...ww,
          id: "baf2CoreTiersLabel",
          label: dw(`${cC}coreTiersLabel`),
          tiers: ow,
          from: 1
        }), vw.length > 0 && (0, Yo.jsx)(nC, {
          ...ww,
          id: "baf2CoreStagesLabel",
          label: dw(`${cC}coreStagesLabel`),
          tiers: vw,
          from: xw + 1
        }), Ww.length > 0 && (0, Yo.jsx)(nC, {
          ...ww,
          id: "baf2CoreAtomicLabel",
          label: dw(`${cC}coreAtomicLabel`),
          tiers: Ww,
          from: sw + 1
        })]
      })
    }
    const IC = "buildAFactory2Game:";

    function NC(ww) {
      let {
        item: dw,
        itemNames: xw,
        children: sw
      } = ww;
      return (0, Yo.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, Yo.jsx)(NK.c, {
          text: xw[dw]
        }), sw]
      })
    }

    function PC(ww) {
      const dw = new Map;
      for (const {
          block: sw
        }
        of ww.newDeposits) {
        var xw;
        dw.set(sw, (null !== (xw = dw.get(sw)) && void 0 !== xw ? xw : 0) + 1)
      }
      return [...dw]
    }

    function yC(ww) {
      let {
        value: dw,
        label: xw,
        more: sw
      } = ww;
      return (0, Yo.jsxs)("li", {
        children: [(0, Yo.jsx)("strong", {
          children: dw
        }), (0, Yo.jsx)("span", {
          children: xw
        }), sw > 0 && (0, Yo.jsxs)("em", {
          children: ["+", sw]
        })]
      })
    }

    function EC(ww) {
      let {
        items: dw,
        itemNames: xw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), [ow, vw] = (0, sw.useState)(null), Ow = null !== ow && dw.includes(ow) ? ow : null;
      return (0, Yo.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Yo.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Kw(`${IC}coreRewardUnlocks`)
        }), (0, Yo.jsx)("ul", {
          children: dw.map((ww => (0, Yo.jsx)("li", {
            children: (0, Yo.jsx)("button", {
              type: "button",
              className: YK()("Baf2PanelIcon", {
                Picked: ww === Ow
              }),
              title: (0, ZK.h)(Kw, ww),
              "aria-label": (0, ZK.h)(Kw, ww),
              "aria-pressed": ww === Ow,
              onClick: () => {
                vw(ww === Ow ? null : ww)
              },
              children: (0, Yo.jsx)(IK.e, {
                itemName: ww,
                amount: 0
              })
            })
          }, ww)))
        }), (0, Yo.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Ow && (0, Yo.jsxs)(Yo.Fragment, {
            children: [(0, Yo.jsx)(NK.c, {
              text: xw[Ow]
            }), " \xb7 ", (0, Yo.jsx)(NK.c, {
              text: xw[Jw(Ow)]
            })]
          }), null === Ow && Kw(`${IC}coreRecipeTap`)]
        })]
      })
    }

    function fC(ww) {
      var dw, xw;
      let {
        def: sw,
        tier: Kw,
        itemNames: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ow = Kw > 1 ? Mw(Kw - 1) : void 0, Ww = Math.round(2 * sw.islandRadius), Sw = Ow ? Math.round(2 * Ow.islandRadius) : Ww, Cw = Kw >= 3 ? Ds(Kw) : null;
      return (0, Yo.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Yo.jsxs)("ul", {
          className: YK()("Baf2CoreStats", {
            Four: null !== Cw
          }),
          children: [(0, Yo.jsx)(yC, {
            value: `${Ww}\xd7${Ww}`,
            label: vw(`${IC}coreStatIsland`),
            more: Ww - Sw
          }), (0, Yo.jsx)(yC, {
            value: String(sw.machineAllowance),
            label: vw(`${IC}coreStatMachines`),
            more: sw.machineAllowance - (null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.machineAllowance) && void 0 !== dw ? dw : sw.machineAllowance)
          }), (0, Yo.jsx)(yC, {
            value: String(sw.beltAllowance),
            label: vw(`${IC}coreStatBelts`),
            more: sw.beltAllowance - (null !== (xw = null === Ow || void 0 === Ow ? void 0 : Ow.beltAllowance) && void 0 !== xw ? xw : sw.beltAllowance)
          }), null !== Cw && (0, Yo.jsx)(yC, {
            value: String(Cw),
            label: vw(`${IC}coreStatStorage`),
            more: Cw - (Ow ? Ds(Kw - 1) : Cw)
          })]
        }), sw.reward && (0, Yo.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Yo.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: vw(`${IC}coreRewardItem`)
          }), (0, Yo.jsx)(NC, {
            item: sw.reward,
            itemNames: ow
          })]
        }), sw.newDeposits.length > 0 && (0, Yo.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Yo.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: vw(sw.newDeposits.length > 1 ? `${IC}coreRewardDeposits` : `${IC}coreRewardDeposit`)
          }), PC(sw).map((ww => {
            let [dw, xw] = ww;
            return (0, Yo.jsx)(NC, {
              item: dw,
              itemNames: ow,
              children: xw > 1 && ` \xd7${xw}`
            }, dw)
          }))]
        }), sw.unlocks.length > 0 && (0, Yo.jsx)(EC, {
          items: sw.unlocks,
          itemNames: ow
        }), (0, Yo.jsx)(JC, {
          tier: Kw
        })]
      })
    }

    function JC(ww) {
      let {
        tier: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), sw = vK[dw];
      if (!sw) return null;
      const Kw = oK(dw, 0, 0).barrierMax !== oK(dw - 1, 0, 0).barrierMax;
      return (0, Yo.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: Kw ? gs.Chestplate : Ls,
            amount: 0
          })
        }), xw(`${IC}gearPerkLine`, {
          perk: xw(`${IC}${sw}`)
        })]
      })
    }

    function pC(ww, dw) {
      return null === ww ? dw : ww.value
    }

    function TC(ww, dw, xw, sw) {
      return null === ww || xw - ww.atMs >= sw ? null : Object.is(ww.value, dw) ? ww.armed ? null : ww : ww.armed ? ww : {
        ...ww,
        armed: !0
      }
    }

    function UC(ww, dw) {
      const xw = dw.filter((dw => {
        var xw;
        return !1 !== (null === (xw = ww.get(dw)) || void 0 === xw ? void 0 : xw.value)
      }));
      for (const [sw, Kw] of ww) Kw.value && !dw.includes(sw) && xw.push(sw);
      return xw
    }

    function iC(ww, dw) {
      const [xw, Kw] = (0, sw.useState)((() => new Map)), ow = () => {
        Kw((dw => function(ww, dw, xw, sw) {
          var Kw;
          let ow = null;
          for (const [vw, Ow] of ww) {
            const Kw = TC(Ow, dw(vw), xw, sw);
            Kw !== Ow && (ow ??= new Map(ww), null === Kw ? ow.delete(vw) : ow.set(vw, Kw))
          }
          return null !== (Kw = ow) && void 0 !== Kw ? Kw : ww
        }(dw, ww, Date.now(), JK.b)))
      };
      (0, sw.useEffect)((() => {
        ow()
      }), [dw]), (0, sw.useEffect)((() => {
        if (0 === xw.size) return;
        const ww = Math.min(...[...xw.values()].map((ww => ww.atMs))),
          dw = setTimeout(ow, Math.max(0, ww + JK.b - Date.now()) + 1);
        return () => {
          clearTimeout(dw)
        }
      }), [xw, dw]);
      return [xw, (dw, xw) => {
        Kw((sw => {
          const Kw = new Map(sw);
          return Kw.set(dw, function(ww, dw, xw) {
            return {
              value: ww,
              atMs: xw,
              armed: !Object.is(ww, dw)
            }
          }(xw, ww(dw), Date.now())), Kw
        }))
      }]
    }
    const aC = "buildAFactory2Game:";

    function AC(ww) {
      let {
        message: dw,
        itemNames: xw
      } = ww;
      const Kw = Ev(),
        {
          t: ow
        } = (0, nK.I)(),
        [vw, Ow] = (0, sw.useState)(!1),
        [Ww, Sw] = function(ww) {
          const [dw, xw] = iC((dw => ww.includes(dw)), ww);
          return [UC(dw, ww), xw]
        }(dw.baf2CoreBankPaused),
        Cw = new Set(Ww),
        Hw = [...dw.baf2CoreBanked];
      for (const sw of Cw) Hw.some((ww => {
        let [dw] = ww;
        return dw === sw
      })) || Hw.push([sw, 0]);
      return 0 === Hw.length ? null : (0, Yo.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Yo.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": vw,
          onClick: () => {
            Ow(!vw)
          },
          children: [(0, Yo.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: ow(`${aC}coreBankedLater`)
          }), (0, Yo.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Hw.map((ww => {
              let [dw, xw] = ww;
              const sw = Cw.has(dw);
              return (0, Yo.jsxs)("span", {
                className: YK()({
                  Paused: sw
                }),
                title: sw ? ow(`${aC}coreBankPausedTag`) : void 0,
                children: [(0, Yo.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Yo.jsx)(IK.e, {
                    itemName: dw,
                    amount: 0
                  })
                }), xw, sw && (0, Yo.jsx)(VK.b, {
                  name: "pause"
                })]
              }, dw)
            }))
          }), (0, Yo.jsx)(VK.b, {
            name: vw ? "angle-up" : "angle-down"
          })]
        }), vw && (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)("ul", {
            children: Hw.map((ww => {
              let [dw, sw] = ww;
              const vw = Cw.has(dw);
              return (0, Yo.jsxs)("li", {
                children: [(0, Yo.jsxs)(NC, {
                  item: dw,
                  itemNames: xw,
                  children: [(0, Yo.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: sw
                  }), vw && (0, Yo.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: ow(`${aC}coreBankPausedTag`)
                  })]
                }), (0, Yo.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Yo.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === sw,
                    onClick: () => {
                      Kw.send(Vw, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: dw,
                        baf2CoreAmount: sw
                      })
                    },
                    children: ow(`${aC}coreTake`)
                  }), (0, Yo.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Kw.send(Vw, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: dw
                      }), Sw(dw, !vw)
                    },
                    children: ow(vw ? `${aC}coreBankResume` : `${aC}coreBankStop`)
                  })]
                })]
              }, dw)
            }))
          }), (0, Yo.jsx)("p", {
            className: "Baf2CoreHint",
            children: ow(`${aC}coreBankNote`)
          })]
        })]
      })
    }
    const jC = "buildAFactory2Game:";

    function hC(ww) {
      const dw = Math.max(0, Math.floor(ww));
      return `${Math.floor(dw/60)}:${String(dw%60).padStart(2,"0")}`
    }

    function qC(ww) {
      let {
        item: dw
      } = ww;
      return (0, Yo.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Yo.jsx)(IK.e, {
          itemName: dw,
          amount: 0
        })
      })
    }

    function uC() {
      return (0, Yo.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Yo.jsx)(VK.b, {
          name: "bolt"
        })
      })
    }

    function rC(ww) {
      let {
        charge: dw,
        hint: xw,
        itemNames: sw
      } = ww;
      const Kw = Ev(),
        {
          t: ow
        } = (0, nK.I)(),
        [vw, Ow, Ww, Sw, Cw, Hw, bw] = dw,
        [mw, Dw] = function(ww) {
          var dw;
          const [xw, sw] = iC((() => ww), ww);
          return [pC(null !== (dw = xw.get("")) && void 0 !== dw ? dw : null, ww), ww => {
            sw("", ww)
          }]
        }(bw),
        Yw = mw === bw ? Hw : !mw,
        tw = Sw >= Cw,
        Mw = vw.find((ww => {
          let [, dw, xw] = ww;
          return xw < .9 * dw
        }));
      let nw = `${jC}coreChargeWaiting`,
        Iw = {};
      return tw ? nw = `${jC}coreChargeDone` : mw ? nw = `${jC}coreChargeStopped` : Yw && xw ? (nw = `${jC}${xw[0]}`, Iw = {
        item: (0, ZK.h)(ow, xw[1])
      }) : Yw && Mw ? (nw = `${jC}coreChargeShort`, Iw = {
        item: (0, ZK.h)(ow, Mw[0])
      }) : Yw && Ow > 0 && !Ww ? nw = `${jC}coreChargePower` : Yw && (nw = `${jC}coreChargeRunning`), (0, Yo.jsxs)("div", {
        className: YK()("Baf2CoreCharge", {
          Waiting: !Yw && !tw,
          Done: tw
        }),
        children: [(0, Yo.jsxs)("h4", {
          children: [ow(`${jC}coreChargeTitle`), (0, Yo.jsx)("span", {
            children: ow(`${jC}coreChargeProgress`, {
              done: hC(Sw),
              need: hC(Cw)
            })
          })]
        }), (0, Yo.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Yo.jsx)("div", {
            style: {
              width: 100 * Math.min(Sw, Cw) / Cw + "%"
            }
          })
        }), (0, Yo.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [vw.map((ww => {
            var dw;
            let [xw, Kw, vw] = ww;
            const Ow = vw >= .9 * Kw;
            return (0, Yo.jsxs)("li", {
              className: YK()({
                Done: Ow,
                Short: Yw && !Ow
              }),
              children: [(0, Yo.jsx)(qC, {
                item: xw
              }), (0, Yo.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Yo.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Yo.jsx)(NK.c, {
                    text: null !== (dw = sw[xw]) && void 0 !== dw ? dw : xw
                  }), (0, Yo.jsx)("span", {
                    children: ow(`${jC}coreChargeItem`, {
                      now: String(vw),
                      need: String(Kw)
                    })
                  })]
                }), (0, Yo.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Yo.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*vw/Kw)}%`
                    }
                  })
                })]
              })]
            }, xw)
          })), Ow > 0 && (0, Yo.jsxs)("li", {
            className: YK()("Baf2CoreChargePower", {
              Short: Yw && !Ww
            }),
            children: [(0, Yo.jsx)(uC, {}), (0, Yo.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Yo.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Yo.jsx)("span", {
                  children: ow(`${jC}coreChargePowerRow`, {
                    power: od(Ow)
                  })
                })
              })
            })]
          })]
        }), (0, Yo.jsx)("p", {
          className: "Baf2CoreHint",
          children: ow(nw, Iw)
        }), !tw && (Yw || mw) && (0, Yo.jsx)("button", {
          type: "button",
          className: YK()("Baf2CoreChargeToggle", {
            Stopped: mw
          }),
          onClick: () => {
            Kw.send(Vw, {
              baf2CoreAction: "chargePause"
            }), Dw(!mw)
          },
          children: ow(mw ? `${jC}coreChargeRestart` : `${jC}coreChargeStop`)
        })]
      })
    }

    function lC(ww) {
      let {
        charge: dw,
        reached: xw,
        itemNames: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)();
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2CoreCharge", {
          Done: xw
        }),
        children: [(0, Yo.jsxs)("h4", {
          children: [Kw(`${jC}coreChargeTitle`), (0, Yo.jsx)("span", {
            children: Kw(`${jC}coreChargeSpecTime`, {
              time: hC(dw.seconds)
            })
          })]
        }), (0, Yo.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [dw.items.map((ww => {
            var dw;
            let {
              item: ow,
              amount: vw
            } = ww;
            return (0, Yo.jsxs)("li", {
              className: YK()({
                Done: xw
              }),
              children: [(0, Yo.jsx)(qC, {
                item: ow
              }), (0, Yo.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Yo.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Yo.jsx)(NK.c, {
                    text: null !== (dw = sw[ow]) && void 0 !== dw ? dw : ow
                  }), (0, Yo.jsx)("span", {
                    children: Kw(`${jC}coreChargeSpecItem`, {
                      need: String(vw)
                    })
                  })]
                })
              })]
            }, ow)
          })), dw.powerPerS > 0 && (0, Yo.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Yo.jsx)(uC, {}), (0, Yo.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Yo.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Yo.jsx)("span", {
                  children: Kw(`${jC}coreChargePowerRow`, {
                    power: od(dw.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const kC = "buildAFactory2Game:";

    function QC(ww) {
      let {
        def: dw,
        reached: xw,
        banked: sw,
        itemNames: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)();
      return (0, Yo.jsx)("ul", {
        className: "Baf2CoreCost",
        children: dw.cost.map((ww => {
          let {
            item: dw,
            amount: vw
          } = ww;
          const Ow = xw ? 0 : sw(dw);
          return (0, Yo.jsx)("li", {
            children: (0, Yo.jsx)(NC, {
              item: dw,
              itemNames: Kw,
              children: (0, Yo.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Ow > 0 ? ow(`${kC}coreBankedFor`, {
                  amount: String(Ow),
                  total: String(vw)
                }) : `\xd7${vw}`
              })
            })
          }, dw)
        }))
      })
    }

    function RC(ww, dw) {
      if (dw >= Cw()) return ww(`${kC}coreMaxTier`);
      const xw = Sw[dw + 1];
      return xw && !xw.startsWith("upgradeCore") ? ww(`${kC}coreGateQuest`, {
        quest: ww(`${kC}quest_${xw}`)
      }) : ww(`${kC}coreGateClosed`)
    }

    function zC() {
      const {
        t: ww
      } = (0, nK.I)(), dw = Ev(), xw = (0, sw.useRef)(null), Kw = (0, sw.useRef)(Date.now());
      return TS(!0, xw), (0, Yo.jsx)("div", {
        ref: xw,
        className: "Baf2CoreGrow",
        children: (0, Yo.jsx)(mv.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Kw.current >= 600 && dw.send(Vw, {
              baf2CoreAction: "submit"
            })
          },
          children: ww(`${kC}coreGrow`)
        })
      })
    }

    function eC(ww) {
      let {
        message: dw,
        itemNames: xw,
        next: sw
      } = ww;
      const Kw = Ev(),
        {
          t: ow
        } = (0, nK.I)(),
        vw = dw.baf2CoreTier,
        Ow = dw.baf2CoreReady,
        Ww = dw.baf2CoreNeeds.filter((ww => {
          let [, dw, xw, sw] = ww;
          return sw > 0 && dw < xw
        })),
        Sw = dw.baf2CoreNeeds.every((ww => {
          let [, dw, xw] = ww;
          return dw >= xw
        })),
        Cw = dw.baf2CoreKeep;
      return (0, Yo.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Ow && (0, Yo.jsx)(zC, {}), (0, Yo.jsx)("h3", {
            children: ow(`${kC}coreBring`)
          }), (0, Yo.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: dw.baf2CoreNeeds.map((ww => {
              let [dw, sw, vw, Ow] = ww;
              return (0, Yo.jsxs)("li", {
                className: YK()({
                  Done: sw >= vw
                }),
                children: [(0, Yo.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Yo.jsx)(IK.e, {
                    itemName: dw,
                    amount: 0
                  })
                }), (0, Yo.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Yo.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Yo.jsx)(NK.c, {
                      text: xw[dw]
                    }), (0, Yo.jsxs)("span", {
                      children: [sw, "/", vw]
                    })]
                  }), (0, Yo.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Yo.jsx)("div", {
                      style: {
                        width: 100 * sw / vw + "%"
                      }
                    }), Ow > 0 && (0, Yo.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Ow / vw + "%"
                      }
                    })]
                  })]
                }), Ow > 0 && sw < vw && (0, Yo.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Kw.send(Vw, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: dw
                    })
                  },
                  children: ow(`${kC}coreDeposit`, {
                    amount: String(Ow)
                  })
                })]
              }, dw)
            }))
          }), dw.baf2CoreCharge && (0, Yo.jsx)(rC, {
            charge: dw.baf2CoreCharge,
            hint: dw.baf2CoreChargeHint,
            itemNames: xw
          }), !Ow && Ww.length > 1 && (0, Yo.jsx)(mv.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Kw.send(Vw, {
                baf2CoreAction: "submit"
              })
            },
            children: ow(`${kC}coreHandOver`)
          }), !Ow && void 0 !== Cw && (0, Yo.jsx)("p", {
            className: "Baf2CoreHint",
            children: ow(`${kC}coreKeepRest`, {
              item: (0, ZK.h)(ow, Cw)
            })
          }), !Ow && !Sw && 0 === Ww.length && void 0 === Cw && (0, Yo.jsx)("p", {
            className: "Baf2CoreHint",
            children: ow(`${kC}coreNothingHeld`)
          }), (0, Yo.jsx)(AC, {
            message: dw,
            itemNames: xw
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Yo.jsx)("h3", {
            children: ow(`${kC}coreRewards`)
          }), (0, Yo.jsx)(fC, {
            def: sw,
            tier: vw + 1,
            itemNames: xw
          })]
        })]
      })
    }

    function GC(ww) {
      let {
        message: dw,
        itemNames: xw,
        shown: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), ow = dw.baf2CoreTier, vw = Mw(sw), Ow = sw <= ow, Ww = new Map(dw.baf2CoreBanked), Sw = !nw(ow, Iw(dw)) && sw === ow;
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2CoreBody", {
          Locked: !Ow
        }),
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Yo.jsx)("h3", {
            children: Kw(Ow ? `${kC}coreItTook` : `${kC}coreItNeeds`)
          }), 0 === vw.cost.length && (0, Yo.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kw(`${kC}coreTierStart`)
          }), vw.cost.length > 0 && (0, Yo.jsx)(QC, {
            def: vw,
            reached: Ow,
            banked: ww => {
              var dw;
              return function(ww, dw, xw, sw) {
                let Kw = ww;
                for (let vw = dw + 2; vw <= xw; vw++) {
                  var ow;
                  const ww = Mw(vw).cost.find((ww => ww.item === sw)),
                    dw = Math.min(Kw, null !== (ow = null === ww || void 0 === ww ? void 0 : ww.amount) && void 0 !== ow ? ow : 0);
                  if (vw === xw) return dw;
                  Kw -= dw
                }
                return 0
              }(null !== (dw = Ww.get(ww)) && void 0 !== dw ? dw : 0, ow, sw, ww)
            },
            itemNames: xw
          }), vw.charge && (0, Yo.jsx)(lC, {
            charge: vw.charge,
            reached: Ow,
            itemNames: xw
          }), Sw && (0, Yo.jsxs)(Yo.Fragment, {
            children: [(0, Yo.jsx)("p", {
              className: "Baf2CoreHint",
              children: RC(Kw, ow)
            }), (0, Yo.jsx)(AC, {
              message: dw,
              itemNames: xw
            })]
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Yo.jsx)("h3", {
            children: Kw(Ow ? `${kC}coreGave` : `${kC}coreLockedRewards`)
          }), (0, Yo.jsx)(fC, {
            def: vw,
            tier: sw,
            itemNames: xw
          })]
        })]
      })
    }

    function FC(ww, dw) {
      const {
        key: xw,
        params: sw
      } = mw(dw - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ww(`${kC}${xw}`, sw)
    }
    const ZC = "buildAFactory2Game:",
      XC = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      BC = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function LC(ww) {
      let {
        view: dw,
        close: xw,
        askIslands: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), [vw, Ow] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        if (!vw) return;
        const ww = window.setTimeout((() => {
          Ow(!1)
        }), JK.b);
        return () => {
          window.clearTimeout(ww)
        }
      }), [vw]);
      const {
        message: Ww,
        itemNames: Sw
      } = dw, Cw = Ww.baf2CoreTier, Hw = Mw(Cw), bw = nw(Cw, Iw(Ww)), [Yw, tw] = Ww.baf2CoreMachines, [Vw, Nw] = Ww.baf2CoreBelts, Pw = Ww.baf2CoreStorage, yw = Ww.baf2CoreReady, [Ew, fw] = (0, sw.useState)(null), Jw = (null === Ew || void 0 === Ew ? void 0 : Ew.at) === Cw && Ew.ready === yw ? Ew.tier : bw ? Cw + 1 : Cw;
      let pw = "coreTierLocked";
      Jw <= Cw ? pw = "coreTierReached" : Jw === Cw + 1 && (pw = "coreTierNext");
      const Tw = ow(`${ZC}${Mw(Jw).nameKey}`),
        Uw = Jw === Cw + 1 ? bw : null,
        iw = mw(Jw, {
          tier: pw,
          stage: XC[pw],
          atomic: BC[pw]
        }),
        aw = ow(`${ZC}${iw.key}`, {
          ...iw.params,
          name: Tw
        }),
        Aw = mw(Cw, Dw),
        jw = ow(`${ZC}${Aw.key}`, {
          ...Aw.params,
          name: ow(`${ZC}${Hw.nameKey}`)
        });
      return (0, Yo.jsx)(bv.d, {
        close: xw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2CoreTitle",
                children: ow(`${ZC}coreTitle`)
              }), void 0 !== Ww.baf2CoreIslandName && (0, Yo.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Ww.baf2CoreIslandName
              }), (0, Yo.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Yo.jsx)("span", {
                  children: jw
                }), (0, Yo.jsx)("span", {
                  className: YK()({
                    Full: Yw >= tw
                  }),
                  children: ow(`${ZC}coreMachineCount`, {
                    amount: String(Yw),
                    total: String(tw)
                  })
                }), (0, Yo.jsx)("span", {
                  className: YK()({
                    Full: Vw >= Nw
                  }),
                  children: ow(`${ZC}coreBeltCount`, {
                    amount: String(Vw),
                    total: String(Nw)
                  })
                }), void 0 !== Pw && (0, Yo.jsx)("span", {
                  className: YK()({
                    Full: Pw[0] >= Pw[1]
                  }),
                  children: ow(`${ZC}coreStorageCount`, {
                    amount: String(Pw[0]),
                    total: String(Pw[1])
                  })
                })]
              })]
            }), (0, Yo.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Ww.baf2CoreIslands && (0, Yo.jsx)(mv.f, {
                className: "Baf2CoreIslandsButton",
                disabled: vw,
                onClick: () => {
                  Ow(!0), Kw()
                },
                children: ow(`${ZC}islandsOpenButton`)
              }), (0, Yo.jsx)(mv.i, {
                onClick: xw
              })]
            })]
          }), (0, Yo.jsx)(VC, {
            tier: Cw,
            shown: Jw,
            QD: ww => {
              fw({
                tier: ww,
                at: Cw,
                ready: yw
              })
            }
          }), (0, Yo.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [aw, Jw > Cw + 1 && (0, Yo.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: FC(ow, Jw)
            })]
          }), 6 === Jw && Jw > Cw && (0, Yo.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ow(`${ZC}coreStagesNote`)
          }), 11 === Jw && Jw > Cw && (0, Yo.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ow(`${ZC}coreAtomicNote`)
          }), Uw && (0, Yo.jsx)(eC, {
            message: Ww,
            itemNames: Sw,
            next: Uw
          }), !Uw && (0, Yo.jsx)(GC, {
            message: Ww,
            itemNames: Sw,
            shown: Jw
          })]
        })
      })
    }
    const gC = {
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
    const wH = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: gK,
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

    function dH(ww) {
      return ww.baf2DropCometOreOnly ? "dropCometOre" : ww.baf2DropCometIsotope ? "seed" === ww.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function xH(ww) {
      let {
        message: dw,
        quests: xw,
        close: Kw,
        leave: ow
      } = ww;
      const vw = Ev(),
        {
          t: Ow
        } = (0, nK.I)(),
        Ww = (0, rS.j)(pK, xw.get()),
        Sw = function(ww) {
          var dw;
          if (!Uw(ww.tutorial)) return null;
          const xw = ww.rows.find((ww => ww.current)),
            sw = xw ? gC[xw.key] : void 0;
          return null !== (dw = null !== sw && void 0 !== sw ? sw : ww.side ? gC[ww.side.row.key] : void 0) && void 0 !== dw ? dw : null
        }(Ww),
        Cw = null === Ww.tier || so(Ww.tier),
        Hw = Cw ? wH : wH.filter((ww => {
          let {
            item: dw
          } = ww;
          return dw !== gK
        })),
        [bw, mw] = (0, sw.useState)(null),
        Dw = null !== bw && void 0 !== bw ? bw : !dw.baf2DropFoundSalvage && Cw,
        Yw = dw.baf2DropRuinDistance,
        tw = dw.baf2DropComet,
        Mw = dw.baf2DropOldWorks,
        nw = dw.baf2DropGrove,
        Vw = function(ww) {
          return 2 + Number(void 0 !== ww.baf2DropComet) + Number(!!ww.baf2DropOwedComet || void 0 !== ww.baf2DropOwedWaitMinutes) + Number(void 0 !== ww.baf2DropDigDistance) + Number(void 0 !== ww.baf2DropOldWorks) + Number(void 0 !== ww.baf2DropGrove)
        }(dw),
        Iw = ww => {
          vw.send("baf2Drop", {
            baf2DropTo: ww
          }), ow()
        };
      let Nw = Ow("buildAFactory2Game:dropRuinNone");
      if (null !== Yw) {
        let ww = dw.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        dw.baf2DropRuinOldWorks && (ww = "dropRuinOldWorks");
        const xw = void 0 === dw.baf2DropRuinCluster ? Ow("buildAFactory2Game:dropRuinOpen") : Ow("buildAFactory2Game:dropRuinCluster", {
          count: String(dw.baf2DropRuinCluster)
        });
        Nw = `${Ow(`buildAFactory2Game:${ww}`,{distance:String(Yw)})} ${xw}`
      }
      let Pw = Ow("buildAFactory2Game:dropBelowDescription");
      void 0 !== dw.baf2DropBelowLook && (Pw = Ow("buildAFactory2Game:dropBelowLook", {
        look: Ow(dw.baf2DropBelowLook)
      }));
      const yw = "buildAFactory2Game:wildsRegion_survivorGrove" === dw.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Ew = mo(Ow, 60 * function(ww) {
          const [dw, xw] = (0, sw.useState)((() => Date.now())), [Kw, ow] = (0, sw.useState)(dw);
          return (0, sw.useEffect)((() => {
            const ww = Date.now();
            xw(ww), ow(ww)
          }), [ww]), (0, sw.useEffect)((() => {
            const ww = window.setInterval((() => {
              ow(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ww)
            }
          }), []), Math.max(1, ww.baf2DropRenewMinutes - Math.floor((Kw - dw) / 6e4))
        }(dw)),
        fw = function(ww, dw, xw) {
          return "ruin" === ww && !xw || "owed" === ww && !dw.baf2DropOwedComet ? null : ww
        }(Sw, dw, null !== Yw),
        Jw = function(ww) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          return YK()("Baf2DropTile", ...xw, {
            Wanted: fw === ww
          })
        };
      return (0, Yo.jsx)(bv.d, {
        close: Kw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Yo.jsxs)("section", {
          className: YK()("Baf2Panel Baf2DropMap", {
            Many: Vw >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Ow("buildAFactory2Game:dropMapTitle")
              }), (0, Yo.jsx)("p", {
                children: Ow("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Yo.jsx)(mv.i, {
              onClick: Kw
            })]
          }), (0, Yo.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== tw && (0, Yo.jsxs)(mv.C, {
              className: Jw("comet", "Baf2DropComet"),
              onClick: () => {
                Iw("comet")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropComet")
              }), (0, Yo.jsx)("span", {
                children: Ow(`buildAFactory2Game:${dH(dw)}`, {
                  distance: String(tw)
                })
              })]
            }), dw.baf2DropOwedComet && (0, Yo.jsxs)(mv.C, {
              className: Jw("owed", "Baf2DropComet"),
              onClick: () => {
                Iw("owed")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropOwedComet")
              }), (0, Yo.jsx)("span", {
                children: dw.baf2DropOwedIsotope ? Ow("buildAFactory2Game:dropOwedIsotopeDescription") : Ow("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== dw.baf2DropOwedWaitMinutes && (0, Yo.jsxs)(mv.C, {
              className: Jw("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropOwedComet")
              }), (0, Yo.jsx)("span", {
                children: Ow("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(dw.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Yo.jsxs)(mv.f, {
              className: Jw("below"),
              onClick: () => {
                Iw("below")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropBelow")
              }), (0, Yo.jsx)("span", {
                children: Pw
              })]
            }), void 0 !== dw.baf2DropDigDistance && (0, Yo.jsxs)(mv.r, {
              className: Jw("dig"),
              onClick: () => {
                Iw("dig")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropDig")
              }), (0, Yo.jsx)("span", {
                children: Ow("buildAFactory2Game:dropDigDescription", {
                  distance: String(dw.baf2DropDigDistance),
                  y: bo(dw.baf2DropDigY)
                })
              })]
            }), void 0 !== nw && (0, Yo.jsxs)(mv.r, {
              className: Jw("grove", "Baf2DropGrove"),
              onClick: () => {
                Iw("grove")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropGrove")
              }), (0, Yo.jsx)("span", {
                children: Ow(`buildAFactory2Game:${yw}`, {
                  distance: String(nw)
                })
              })]
            }), (0, Yo.jsxs)(mv.m, {
              className: Jw("ruin"),
              disabled: null === Yw,
              onClick: () => {
                Iw("ruin")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropRuin")
              }), (0, Yo.jsx)("span", {
                children: Nw
              })]
            }), void 0 !== Mw && (0, Yo.jsxs)(mv.P, {
              className: Jw("works"),
              onClick: () => {
                Iw("works")
              },
              children: [(0, Yo.jsx)("strong", {
                children: Ow("buildAFactory2Game:dropOldWorks")
              }), (0, Yo.jsx)("span", {
                children: Ow("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Mw)
                })
              })]
            })]
          }), (0, Yo.jsx)("p", {
            className: "Baf2DropRenew",
            children: Ow("buildAFactory2Game:dropRenew", {
              time: Ew
            })
          }), (0, Yo.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Dw,
            onToggle: ww => {
              ww.currentTarget.open !== Dw && mw(ww.currentTarget.open)
            },
            children: [(0, Yo.jsx)("summary", {
              children: Ow("buildAFactory2Game:dropSalvageWhat")
            }), (0, Yo.jsx)("p", {
              children: Ow("buildAFactory2Game:dropSalvageIntro")
            }), (0, Yo.jsx)("ul", {
              children: Hw.map((ww => {
                let {
                  item: dw,
                  nameKey: xw,
                  useKey: sw,
                  params: Kw
                } = ww;
                return (0, Yo.jsxs)("li", {
                  children: [(0, Yo.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Yo.jsx)(IK.e, {
                      itemName: dw,
                      amount: 0
                    })
                  }), (0, Yo.jsxs)("span", {
                    children: [(0, Yo.jsx)("strong", {
                      children: Ow(xw)
                    }), ": ", Ow(sw, Kw)]
                  })]
                }, dw)
              }))
            })]
          })]
        })
      })
    }
    const sH = "buildAFactory2Game:";

    function KH(ww, dw) {
      return ww.sendIslandEdit(sd, {
        baf2CoopAction: "leave",
        baf2IslandId: dw.baf2IslandId
      })
    }

    function oH(ww) {
      let {
        card: dw,
        canRename: xw,
        done: Kw,
        t: ow
      } = ww;
      const vw = Ev(),
        [Ow, Ww] = (0, sw.useState)(dw.baf2IslandName),
        Sw = oS(Ow),
        Cw = "" === Sw || vS(Sw),
        Hw = () => {
          !Cw && xw && (Sw !== dw.baf2IslandName ? Kw(vw.sendIslandEdit(xd, {
            baf2IslandsAction: "rename",
            baf2IslandId: dw.baf2IslandId,
            baf2IslandName: Sw
          })) : Kw(null))
        },
        bw = () => {
          Kw(null)
        };
      return (0, Yo.jsxs)("div", {
        className: "Baf2IslandForm",
        ...JS(bw),
        children: [(0, Yo.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [ow(`${sH}islandsRenameLabel`), (0, Yo.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ow,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: pS,
            onChange: ww => {
              Ww(ww.target.value)
            },
            ...fS(Hw, bw)
          })]
        }), "" === Sw && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ow(`${sH}islandsRenameEmpty`)
        }), vS(Sw) && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ow(`${sH}islandsNameReserved`)
        }), (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Yo.jsx)(mv.r, {
            disabled: Cw || !xw,
            onClick: Hw,
            children: ow(`${sH}islandsRenameSave`)
          }), (0, Yo.jsx)(mv.f, {
            onClick: bw,
            children: ow(`${sH}islandsCancel`)
          })]
        })]
      })
    }

    function vH(ww) {
      let {
        card: dw,
        canDelete: xw,
        done: Kw,
        t: ow
      } = ww;
      const vw = Ev(),
        [Ow, Ww] = (0, sw.useState)(""),
        Sw = function(ww, dw) {
          return oS(ww).toLowerCase() === oS(dw).toLowerCase()
        }(Ow, dw.baf2IslandName),
        Cw = () => {
          Sw && xw && Kw(vw.sendIslandEdit(xd, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: dw.baf2IslandId
          }))
        },
        Hw = () => {
          Kw(null)
        },
        bw = tS("name"),
        [mw, Dw = ""] = ow(`${sH}islandsDeleteConfirm`, {
          name: bw
        }).split(bw);
      return (0, Yo.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...JS(Hw),
        children: [(0, Yo.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Yo.jsxs)("span", {
            children: [mw, (0, Yo.jsx)("strong", {
              children: dw.baf2IslandName
            }), Dw]
          }), (0, Yo.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ow,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: pS,
            onChange: ww => {
              Ww(ww.target.value)
            },
            ...fS(Cw, Hw)
          })]
        }), NS(dw) && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ow(`${sH}islandsDeleteLeftBack`)
        }), (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Yo.jsx)(mv.P, {
            disabled: !Sw || !xw,
            onClick: Cw,
            children: ow(`${sH}islandsDeleteForGood`)
          }), (0, Yo.jsx)(mv.f, {
            onClick: Hw,
            children: ow(`${sH}islandsCancel`)
          })]
        })]
      })
    }

    function OH(ww) {
      let {
        members: dw,
        t: xw
      } = ww;
      const sw = dw.length;
      return (0, Yo.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Yo.jsxs)("span", {
          children: [1 === sw ? xw(`${sH}islandsPlayersOne`) : xw(`${sH}islandsPlayers`, {
            count: String(sw)
          }), " "]
        }), dw.map(((ww, dw) => (0, Yo.jsxs)("span", {
          className: YK()("Baf2IslandMember", {
            Here: ww.baf2MemberHere
          }),
          title: ww.baf2MemberHere ? xw(`${sH}islandsPlayerHere`) : void 0,
          children: [ww.baf2MemberName, dw < sw - 1 ? ", " : ""]
        }, ww.baf2MemberKey)))]
      })
    }

    function WH(ww) {
      let {
        card: dw,
        answered: xw,
        nowMs: Kw,
        t: ow
      } = ww;
      const vw = Ev(),
        [Ow, Ww] = (0, sw.useState)(new Map),
        Sw = NS(dw);
      if (!Sw) return null;
      return (0, Yo.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Yo.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ow(`${sH}islandsLeftTitle`)
        }), (0, Yo.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Sw.left.map((ww => {
            const sw = ww.baf2LeftKey,
              Cw = yS(Ow.get(sw), xw, Kw),
              Hw = function(ww) {
                return 1 === ww ? [`${dS}islandsLeftItemsOne`] : [`${dS}islandsLeftItems`, {
                  count: String(ww)
                }]
              }(ww.baf2LeftItems);
            return (0, Yo.jsx)("li", {
              className: YK()("Baf2IslandPerson", {
                Pending: Cw
              }),
              children: (0, Yo.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Yo.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ww.baf2LeftName
                }), (0, Yo.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ow(Hw[0], Hw[1])
                }), Sw.claim && (0, Yo.jsx)(mv.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Cw,
                  onClick: () => {
                    (ww => {
                      const xw = vw.sendIslandEdit(sd, {
                        baf2CoopAction: "claim",
                        baf2IslandId: dw.baf2IslandId,
                        baf2LeftKey: ww
                      });
                      Ww((dw => new Map(dw).set(ww, {
                        atMs: Date.now(),
                        answer: xw
                      })))
                    })(sw)
                  },
                  children: ow(`${sH}islandsClaim`)
                })]
              })
            }, sw)
          }))
        }), Sw.goThere && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ow(`${sH}islandsClaimGoThere`)
        })]
      })
    }

    function SH(ww) {
      let {
        card: dw,
        view: xw,
        blocked: Kw,
        maxIslands: ow,
        answered: vw,
        nowMs: Ow,
        done: Ww,
        openSocial: Sw,
        t: Cw
      } = ww;
      const Hw = Ev(),
        [bw, mw] = (0, sw.useState)(new Map),
        [Dw, Yw] = (0, sw.useState)(new Map),
        [tw, Mw] = (0, sw.useState)(null),
        nw = (0, sw.useRef)(null);
      aS(nw);
      const Vw = dw.baf2IslandId,
        Iw = dw.baf2IslandCoop,
        Nw = null !== Iw && void 0 !== Iw && Iw.baf2CoopMembers.some((ww => ww.baf2MemberKey === tw)) ? tw : null,
        Pw = function(ww, dw) {
          const xw = ww.baf2IslandCoop;
          return xw && PS(xw) || null !== dw ? void 0 : ww.baf2IslandInvitable
        }(dw, Kw),
        yw = function(ww, dw) {
          const xw = ww.baf2IslandCoop;
          return xw && PS(xw) ? {
            key: `${dS}islandsCoopFull`,
            params: {
              max: String(xw.baf2CoopMax)
            }
          } : void 0 !== ww.baf2IslandInvitable && null === dw || xw && !xw.baf2CoopManageHere ? null : "degraded" === dw || "stuck" === dw ? {
            key: `${dS}islandsInviteNotLoaded`
          } : null === dw || function(ww) {
            return "notHome" === ww || "wilds" === ww || "visiting" === ww
          }(dw) || CS(dw) ? {
            key: `${dS}islandsInviteGoThere`
          } : {
            key: `${dS}islandsInviteBusy`
          }
        }(dw, Kw),
        Ew = () => {
          var ww;
          Mw(null), null === (ww = nw.current) || void 0 === ww || ww.focus()
        };
      return (0, Yo.jsxs)("div", {
        ref: nw,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...JS(null === Nw ? Ww : Ew),
        children: [Iw && (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Cw(`${sH}islandsPlayersTitle`, {
              count: String(Iw.baf2CoopMembers.length),
              max: String(Iw.baf2CoopMax)
            })
          }), (0, Yo.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Iw.baf2CoopMembers.map(((ww, dw) => {
              const sw = ww.baf2MemberKey,
                Kw = yS(bw.get(sw), vw, Ow);
              return (0, Yo.jsxs)("li", {
                className: YK()("Baf2IslandPerson", {
                  Pending: Kw
                }),
                children: [(0, Yo.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Yo.jsx)("span", {
                    className: YK()("Baf2IslandPersonName", {
                      Here: ww.baf2MemberHere
                    }),
                    children: ww.baf2MemberName
                  }), ww.baf2MemberHere && (0, Yo.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Cw(`${sH}islandsPlayerHere`)
                  }), 0 === dw && (0, Yo.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Cw(`${sH}islandsPlayerOwner`)
                  }), xw.remove && dw > 0 && !Kw && Nw !== sw && (0, Yo.jsx)(mv.S, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ww;
                      Mw(sw), null === (ww = nw.current) || void 0 === ww || ww.focus()
                    },
                    children: Cw(`${sH}islandsRemove`)
                  })]
                }), Nw === sw && (0, Yo.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Yo.jsx)("p", {
                    children: cS(Cw, `${sH}islandsRemoveConfirm`, {
                      player: ww.baf2MemberName
                    })
                  }), (0, Yo.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Yo.jsx)(mv.P, {
                      onClick: () => {
                        (ww => {
                          const dw = Hw.sendIslandEdit(sd, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Vw,
                            baf2MemberKey: ww.baf2MemberKey
                          });
                          mw((xw => new Map(xw).set(ww.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: dw
                          }))), Ew()
                        })(ww)
                      },
                      children: Cw(`${sH}islandsRemoveYes`)
                    }), (0, Yo.jsx)(mv.f, {
                      onClick: Ew,
                      children: Cw(`${sH}islandsCancel`)
                    })]
                  })]
                })]
              }, sw)
            }))
          })]
        }), (void 0 !== Pw || null !== yw) && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Cw(`${sH}islandsInviteTitle`)
        }), !Iw && (void 0 !== Pw || null !== yw) && (0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Cw(`${sH}islandsInviteShareNote`)
        }), 0 === (null === Pw || void 0 === Pw ? void 0 : Pw.length) && (0, Yo.jsx)(CH, {
          openSocial: Sw,
          t: Cw
        }), void 0 !== Pw && Pw.length > 0 && (0, Yo.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Pw.map((ww => {
            const dw = !0 === ww.baf2InvitableSent || yS(Dw.get(ww.baf2InvitableId), vw, Ow);
            return (0, Yo.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Yo.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Yo.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ww.baf2InvitableName
                }), ww.baf2InvitableFull && !dw && (0, Yo.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Cw(`${sH}islandsInviteTheirFull`, {
                    max: String(ow)
                  })
                }), (dw || !ww.baf2InvitableFull) && (0, Yo.jsx)(mv.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: dw,
                  onClick: () => {
                    (ww => {
                      const dw = Hw.sendIslandEdit(sd, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Vw,
                        baf2InvitableId: ww
                      });
                      Yw((xw => new Map(xw).set(ww, {
                        atMs: Date.now(),
                        answer: dw
                      })))
                    })(ww.baf2InvitableId)
                  },
                  children: Cw(dw ? `${sH}islandsInvited` : `${sH}islandsInvite`)
                })]
              })
            }, ww.baf2InvitableId)
          }))
        }), yw && (0, Yo.jsx)(hS, {
          note: yw,
          t: Cw
        }), (0, Yo.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Yo.jsx)(mv.f, {
            onClick: Ww,
            children: Cw(`${sH}islandsDone`)
          })
        })]
      })
    }

    function CH(ww) {
      let {
        openSocial: dw,
        t: xw
      } = ww;
      return (0, Yo.jsxs)(Yo.Fragment, {
        children: [(0, Yo.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: xw(dw ? `${sH}islandsInviteNobody` : `${sH}islandsInviteNobodyGuest`)
        }), dw && (0, Yo.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Yo.jsx)(mv.f, {
            onClick: dw,
            children: xw("socialBar:social")
          })
        })]
      })
    }

    function HH(ww) {
      let {
        className: dw,
        text: xw,
        ConfirmButton: Kw,
        confirmLabel: ow,
        canConfirm: vw,
        send: Ow,
        done: Ww,
        t: Sw
      } = ww;
      const Cw = (0, sw.useRef)(null);
      aS(Cw);
      const Hw = () => {
        Ww(null)
      };
      return (0, Yo.jsxs)("div", {
        ref: Cw,
        tabIndex: -1,
        className: YK()("Baf2IslandForm", dw),
        ...JS(Hw),
        children: [(0, Yo.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: xw
        }), (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Yo.jsx)(Kw, {
            disabled: !vw,
            onClick: () => {
              vw && Ww(Ow())
            },
            children: ow
          }), (0, Yo.jsx)(mv.f, {
            onClick: Hw,
            children: Sw(`${sH}islandsCancel`)
          })]
        })]
      })
    }

    function bH(ww) {
      return "hidden" !== ww
    }

    function mH(ww) {
      var dw, xw;
      let {
        card: Kw,
        keepOwn: ow,
        blocked: vw,
        maxIslands: Ow,
        serverNowMs: Ww,
        nowMs: Sw,
        actions: Cw,
        full: Hw,
        waits: bw,
        answered: mw,
        mode: Dw,
        setMode: Yw,
        pending: tw,
        onSent: Mw,
        switchTo: nw,
        leave: Vw,
        coopOn: Iw,
        openSocial: Nw,
        t: Pw
      } = ww;
      const yw = Ev(),
        Ew = Kw.baf2IslandActive,
        fw = Ew ? null : function(ww, dw) {
          if (ww <= 0) return null;
          const xw = dw - ww;
          if (xw < Wo) return [`${dS}islandsPlayedJustNow`];
          if (xw < xS) return [`${dS}islandsPlayedMinutes`, {
            minutes: String(Math.floor(xw / Wo))
          }];
          if (xw < sS) return [`${dS}islandsPlayedHours`, {
            hours: String(Math.floor(xw / xS))
          }];
          const sw = Math.floor(xw / sS);
          return 1 === sw ? [`${dS}islandsPlayedDay`] : [`${dS}islandsPlayedDays`, {
            days: String(sw)
          }]
        }(Kw.baf2IslandLastPlayedMs, Ww),
        Jw = void 0 === (pw = Kw.baf2IslandItems) ? null : 0 === pw ? [`${dS}islandsItemsNone`] : 1 === pw ? [`${dS}islandsItemsOne`] : [`${dS}islandsItems`, {
          count: String(pw)
        }];
      var pw;
      const Tw = function(ww) {
          return ww ? 1 === ww ? [`${dS}islandsWaitingOne`] : [`${dS}islandsWaiting`, {
            count: String(ww)
          }] : null
        }(Kw.baf2IslandWaiting),
        Uw = Kw.baf2IslandUnreadable,
        iw = Kw.baf2IslandCoop,
        aw = IS(Kw, Cw, ow, Hw, Iw, vw),
        Aw = (0, sw.useRef)(null);
      TS(null !== Dw, Aw);
      const jw = () => {
          var ww;
          Yw(null), null === (ww = Aw.current) || void 0 === ww || ww.focus()
        },
        hw = (ww, dw) => {
          jw(), null !== ww && Mw(ww, dw)
        },
        qw = (ww, dw) => Pw(`${sH}${ww}`, {
          time: mo(Pw, dw)
        });
      return (0, Yo.jsxs)("li", {
        ref: Aw,
        tabIndex: -1,
        className: YK()("Baf2IslandCard", {
          Active: Ew,
          Pending: tw,
          Shared: void 0 !== iw
        }),
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Yo.jsx)("strong", {
            className: "Baf2IslandName",
            children: Kw.baf2IslandName
          }), Ew && (0, Yo.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Pw(`${sH}islandsOnThis`)
          }), iw && (0, Yo.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Pw(`${sH}islandsShared`)
          })]
        }), "member" === (null === iw || void 0 === iw ? void 0 : iw.baf2CoopRole) && (0, Yo.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cS(Pw, `${sH}islandsSharedBy`, {
            owner: iw.baf2CoopOwner
          })
        }), void 0 !== Uw && (0, Yo.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Pw("newer" === Uw ? `${sH}islandsUnreadable` : `${sH}islandsDamaged`)
        }), "corrupt" === Uw && Hw && (0, Yo.jsx)("p", {
          className: "Baf2IslandStats",
          children: Pw(`${sH}islandsDamagedFull`)
        }), void 0 === Uw && (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)(jS, {
            tier: Kw.baf2IslandTier,
            t: Pw
          }), (0, Yo.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Yo.jsx)("span", {
              children: 1 === Kw.baf2IslandQuestsDone ? Pw(`${sH}islandsQuestsDoneOne`) : Pw(`${sH}islandsQuestsDone`, {
                count: String(Kw.baf2IslandQuestsDone)
              })
            }), (0, Yo.jsx)("span", {
              children: 1 === Kw.baf2IslandMachines ? Pw(`${sH}islandsMachinesOne`) : Pw(`${sH}islandsMachines`, {
                count: String(Kw.baf2IslandMachines)
              })
            }), Jw && (0, Yo.jsx)("span", {
              children: Pw(Jw[0], Jw[1])
            }), Tw && (0, Yo.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Pw(Tw[0], Tw[1])
            }), fw && (0, Yo.jsx)("span", {
              children: Pw(fw[0], fw[1])
            })]
          })]
        }), iw && void 0 === iw.baf2CoopState && "people" !== Dw && (0, Yo.jsx)(OH, {
          members: iw.baf2CoopMembers,
          t: Pw
        }), null === Dw && (0, Yo.jsx)(WH, {
          card: Kw,
          answered: mw,
          nowMs: Sw,
          t: Pw
        }), aw.note && (0, Yo.jsx)(hS, {
          note: aw.note,
          className: YK()({
            Unreachable: void 0 !== (null === iw || void 0 === iw ? void 0 : iw.baf2CoopState)
          }),
          t: Pw
        }), "rename" === Dw && (0, Yo.jsx)(oH, {
          card: Kw,
          canRename: "enabled" === aw.rename,
          done: hw,
          t: Pw
        }), "delete" === Dw && (0, Yo.jsx)(vH, {
          card: Kw,
          canDelete: "enabled" === aw.delete,
          done: ww => {
            hw(ww, iw ? "delete" : void 0)
          },
          t: Pw
        }), "people" === Dw && (0, Yo.jsx)(SH, {
          card: Kw,
          view: aw,
          blocked: vw,
          maxIslands: Ow,
          answered: mw,
          nowMs: Sw,
          done: jw,
          openSocial: Nw,
          t: Pw
        }), "leave" === Dw && (0, Yo.jsx)(HH, {
          className: "Leave",
          text: cS(Pw, `${sH}islandsLeaveConfirm`, {
            island: Kw.baf2IslandName,
            owner: null !== (dw = null === (xw = Kw.baf2IslandCoop) || void 0 === xw ? void 0 : xw.baf2CoopOwner) && void 0 !== dw ? dw : ""
          }),
          ConfirmButton: mv.P,
          confirmLabel: Pw(`${sH}islandsLeaveYes`),
          canConfirm: "enabled" === aw.leave,
          send: () => KH(yw, Kw),
          done: ww => {
            hw(ww, "leave"), null !== ww && Ew && Vw()
          },
          t: Pw
        }), "unshare" === Dw && (0, Yo.jsx)(HH, {
          className: "Unshare",
          text: cS(Pw, `${sH}islandsStopSharingConfirm`, {
            island: Kw.baf2IslandName
          }),
          ConfirmButton: mv.r,
          confirmLabel: Pw(`${sH}islandsStopSharing`),
          canConfirm: "enabled" === aw.unshare,
          send: () => yw.sendIslandEdit(sd, {
            baf2CoopAction: "unshare",
            baf2IslandId: Kw.baf2IslandId
          }),
          done: ww => {
            hw(ww), null !== ww && Vw()
          },
          t: Pw
        }), null === Dw && !tw && (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Kw.baf2IslandName,
          children: [bH(aw.switch) && (0, Yo.jsx)(mv.r, {
            disabled: "enabled" !== aw.switch,
            onClick: nw,
            children: "tryAgain" === aw.switchLabel ? Pw(`${sH}islandsTryAgain`) : bw.switch > 0 ? qw("islandsSwitchIn", bw.switch) : Pw(`${sH}islandsSwitch`)
          }), bH(aw.rename) && (0, Yo.jsx)(mv.f, {
            disabled: "enabled" !== aw.rename,
            onClick: () => {
              Yw("rename")
            },
            children: Pw(`${sH}islandsRename`)
          }), bH(aw.people) && (0, Yo.jsx)(mv.f, {
            disabled: "enabled" !== aw.people,
            onClick: () => {
              Yw("people")
            },
            children: Pw("players" === aw.peopleLabel ? `${sH}islandsPlayersButton` : `${sH}islandsInviteButton`)
          }), bH(aw.unshare) && (0, Yo.jsx)(mv.f, {
            disabled: "enabled" !== aw.unshare,
            onClick: () => {
              Yw("unshare")
            },
            children: Pw(`${sH}islandsStopSharing`)
          }), bH(aw.dismiss) && (0, Yo.jsx)(mv.f, {
            disabled: "enabled" !== aw.dismiss,
            onClick: () => {
              Mw(KH(yw, Kw), "dismiss"), Ew && Vw()
            },
            children: Pw(`${sH}islandsDismiss`)
          }), bH(aw.leave) && (0, Yo.jsx)(mv.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== aw.leave,
            onClick: () => {
              Yw("leave")
            },
            children: Ew && bw.switch > 0 ? qw("islandsLeaveIn", bw.switch) : Pw(`${sH}islandsLeave`)
          }), bH(aw.delete) && (0, Yo.jsx)(mv.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== aw.delete,
            onClick: () => {
              Yw("delete")
            },
            children: bw.change > 0 && aw.deleteWaits ? qw("islandsDeleteIn", bw.change) : Pw(`${sH}islandsDelete`)
          })]
        })]
      })
    }
    const DH = "buildAFactory2Game:";

    function YH(ww) {
      let {
        invite: dw,
        actions: xw,
        full: Kw,
        maxIslands: ow,
        waitSeconds: vw,
        focus: Ow,
        focused: Ww,
        join: Sw,
        decline: Cw,
        t: Hw
      } = ww;
      const [bw, mw] = (0, sw.useState)(!1), Dw = (0, sw.useRef)(null);
      TS(bw, Dw), (0, sw.useEffect)((() => {
        var ww;
        Ow && (mw(!0), null === (ww = Dw.current) || void 0 === ww || ww.focus(), Ww())
      }), [Ow, Ww]);
      const Yw = function(ww, dw, xw, sw, Kw) {
          return xw ? {
            join: !1,
            note: {
              key: `${dS}islandsJoinTooMany`,
              params: {
                max: String(sw)
              }
            }
          } : ww.baf2InvitePlayers >= Kw ? {
            join: !1,
            note: {
              key: `${dS}islandsJoinFull`
            }
          } : {
            join: dw.switch,
            note: null
          }
        }(dw, xw, Kw, ow, 10),
        tw = dw.baf2InviteIsland,
        Mw = dw.baf2InvitePlayers,
        nw = () => {
          var ww;
          mw(!1), null === (ww = Dw.current) || void 0 === ww || ww.focus()
        },
        Vw = vw > 0 && null === Yw.note ? Hw(`${DH}islandsJoinIn`, {
          time: mo(Hw, vw)
        }) : Hw(`${DH}islandsJoin`);
      return (0, Yo.jsxs)("li", {
        ref: Dw,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...bw ? JS(nw) : {},
        children: [(0, Yo.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Yo.jsx)("strong", {
            className: "Baf2IslandName",
            children: tw
          })
        }), (0, Yo.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cS(Hw, `${DH}islandsInvitedBy`, {
            owner: dw.baf2InviteOwner
          })
        }), (0, Yo.jsx)(jS, {
          tier: dw.baf2InviteTier,
          t: Hw
        }), (0, Yo.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Yo.jsx)("span", {
            children: 1 === Mw ? Hw(`${DH}islandsPlayersCountOne`) : Hw(`${DH}islandsPlayersCount`, {
              count: String(Mw)
            })
          })
        }), Yw.note && (0, Yo.jsx)(hS, {
          note: Yw.note,
          t: Hw
        }), bw && (0, Yo.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: cS(Hw, `${DH}islandsJoinConfirm`, {
            island: tw
          })
        }), !bw && (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": tw,
          children: [(0, Yo.jsx)(mv.r, {
            disabled: !Yw.join,
            onClick: () => {
              var ww;
              mw(!0), null === (ww = Dw.current) || void 0 === ww || ww.focus()
            },
            children: Vw
          }), (0, Yo.jsx)(mv.f, {
            onClick: Cw,
            children: Hw(`${DH}islandsDecline`)
          })]
        }), bw && (0, Yo.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Yo.jsx)(mv.r, {
            disabled: !Yw.join,
            onClick: Sw,
            children: Hw(`${DH}islandsJoinYes`)
          }), (0, Yo.jsx)(mv.f, {
            onClick: nw,
            children: Hw(`${DH}islandsCancel`)
          })]
        })]
      })
    }

    function tH(ww) {
      let {
        invites: dw,
        actions: xw,
        full: sw,
        maxIslands: Kw,
        waitSeconds: ow,
        focus: vw,
        focused: Ow,
        leave: Ww,
        declined: Sw,
        t: Cw
      } = ww;
      const Hw = Ev();
      return (0, Yo.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Yo.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Cw(`${DH}islandsInvitesTitle`)
        }), (0, Yo.jsx)("ul", {
          className: "Baf2IslandCards",
          children: dw.map((ww => {
            const dw = ww.baf2InviteId;
            return (0, Yo.jsx)(YH, {
              invite: ww,
              actions: xw,
              full: sw,
              maxIslands: Kw,
              waitSeconds: ow,
              focus: vw === dw,
              focused: Ow,
              join: () => {
                Hw.send(sd, {
                  baf2CoopAction: "accept",
                  baf2InviteId: dw
                }), Ww()
              },
              decline: () => {
                Hw.send(sd, {
                  baf2CoopAction: "decline",
                  baf2InviteId: dw
                }), Sw(dw)
              },
              t: Cw
            }, dw)
          }))
        })]
      })
    }
    const cH = "buildAFactory2Game:";

    function MH(ww) {
      let {
        cards: dw,
        activeName: xw,
        canStart: Kw,
        waitSeconds: ow,
        leave: vw,
        t: Ow
      } = ww;
      const Ww = Ev(),
        [Sw, Cw] = (0, sw.useState)(!1),
        [Hw, bw] = (0, sw.useState)(""),
        mw = (0, sw.useRef)(null);
      TS(Sw, mw), (0, sw.useEffect)((() => {
        var ww;
        Sw && (null === (ww = mw.current) || void 0 === ww || ww.focus())
      }), [Sw]);
      const Dw = OS(dw),
        Yw = oS(Hw),
        tw = vS(Yw),
        Mw = () => {
          Kw && !tw && (Ww.send(xd, {
            baf2IslandsAction: "new",
            baf2IslandName: Yw === Dw ? "" : Yw
          }), vw())
        },
        nw = () => {
          var ww;
          Cw(!1), null === (ww = mw.current) || void 0 === ww || ww.focus()
        };
      return (0, Yo.jsxs)("li", {
        ref: mw,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Sw ? JS(nw) : {},
        children: [(0, Yo.jsx)("strong", {
          className: "Baf2IslandName",
          children: Ow(`${cH}islandsNewTitle`)
        }), !Sw && (0, Yo.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ow(`${cH}islandsNewNote`)
        }), Sw && (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: cS(Ow, `${cH}islandsNewConfirm`, {
              name: xw
            })
          }), (0, Yo.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Ow(`${cH}islandsNewNameLabel`), (0, Yo.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Hw,
              placeholder: Dw,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: pS,
              onChange: ww => {
                bw(ww.target.value)
              },
              ...fS(Mw, nw)
            })]
          }), tw && (0, Yo.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Ow(`${cH}islandsNameReserved`)
          })]
        }), (0, Yo.jsxs)("div", {
          className: YK()("Baf2IslandButtons", {
            Stacked: Sw
          }),
          children: [(0, Yo.jsx)(mv.r, {
            disabled: !Kw || Sw && tw,
            onClick: () => {
              if (!Sw) return bw(Dw), void Cw(!0);
              Mw()
            },
            children: ow > 0 ? Ow(`${cH}islandsNewIn`, {
              time: mo(Ow, ow)
            }) : Ow(Sw ? `${cH}islandsNewConfirmButton` : `${cH}islandsNew`)
          }), Sw && (0, Yo.jsx)(mv.f, {
            onClick: nw,
            children: Ow(`${cH}islandsCancel`)
          })]
        })]
      })
    }

    function nH(ww) {
      var dw, xw;
      let {
        message: Kw,
        arrivedAtMs: ow,
        close: vw,
        leave: Ow,
        openSocial: Ww
      } = ww;
      const Sw = Ev(),
        {
          t: Cw
        } = (0, nK.I)(),
        Hw = AS(1e3),
        [bw, mw] = (0, sw.useState)(null),
        [Dw, Yw] = (0, sw.useState)(new Map),
        [tw, Mw] = (0, sw.useState)(new Set),
        nw = Kw.baf2IslandCards,
        Vw = function(ww, dw, xw, sw) {
          return (null !== ww && void 0 !== ww ? ww : []).filter((ww => dw + ww.baf2InviteLeftMs > xw && !sw.has(ww.baf2InviteId)))
        }(Kw.baf2IslandsInvites, ow, Hw, tw),
        Iw = Vw.map((ww => ww.baf2InviteId)).join(" "),
        Nw = (0, sw.useRef)(null),
        Pw = US(Nw);
      iS(), (0, sw.useEffect)((() => {
        var ww, dw;
        null !== (ww = Nw.current) && void 0 !== ww && ww.contains(document.activeElement) || (null === (dw = Nw.current) || void 0 === dw || dw.focus())
      }), [Kw, Iw]), (0, sw.useEffect)((() => {
        Yw((ww => function(ww, dw, xw, sw) {
          const Kw = new Map;
          for (const ow of dw) {
            const dw = ww.get(ow.baf2IslandId);
            dw && (void 0 !== dw.untilGone || sw < dw.answer) && DS(dw, ow, xw) && Kw.set(ow.baf2IslandId, dw)
          }
          return Kw.size === ww.size ? ww : Kw
        }(ww, Kw.baf2IslandCards, Date.now(), Kw.baf2IslandsAnswered)))
      }), [Kw]);
      const yw = KS(ow, Kw.baf2IslandsWaitMs, Hw),
        Ew = Kw.baf2IslandsBlocked,
        fw = HS(Ew, yw),
        Jw = function(ww, dw) {
          const xw = HS(ww, 0);
          return {
            switch: xw.switch ? dw : 0,
            change: xw.change ? dw : 0
          }
        }(Ew, yw),
        pw = nw.length >= Kw.baf2IslandsMax,
        Tw = nw.length > 0,
        Uw = function(ww, dw, xw) {
          return ww + Math.max(0, xw - dw)
        }(Kw.baf2IslandsNowMs, ow, Hw),
        iw = null !== (dw = null === (xw = nw.find((ww => ww.baf2IslandActive))) || void 0 === xw ? void 0 : xw.baf2IslandName) && void 0 !== dw ? dw : "",
        aw = function(ww) {
          const dw = ww.filter(VS).length;
          return dw <= 1 && dw < ww.length
        }(nw),
        Aw = !0 === Kw.baf2IslandsCoop,
        jw = function(ww, dw) {
          const xw = ww.find((ww => ww.baf2IslandActive)),
            sw = null === xw || void 0 === xw ? void 0 : xw.baf2IslandCoop;
          return xw && "member" === (null === sw || void 0 === sw ? void 0 : sw.baf2CoopRole) ? {
            key: `${dS}islandsKeepOwnMember`,
            names: {
              owner: sw.baf2CoopOwner,
              island: xw.baf2IslandName
            }
          } : {
            key: dw ? `${dS}islandsKeepOwn` : `${dS}islandsKeepOwnSolo`
          }
        }(nw, Aw),
        [hw, qw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        void 0 !== Kw.baf2IslandsFocusInvite && qw(Kw.baf2IslandsFocusInvite)
      }), [Kw]);
      const uw = (0, sw.useCallback)((() => {
          qw(null)
        }), []),
        rw = bw ? nw.find((ww => ww.baf2IslandId === bw.id)) : void 0,
        lw = bw && rw && "hidden" !== IS(rw, fw, aw, pw, Aw, Ew)[bw.mode] ? bw : null;
      return (0, Yo.jsx)(bv.d, {
        close: vw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Yo.jsxs)("section", {
          ref: Nw,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Pw ? {
            marginTop: `${Pw.marginTop}px`,
            maxHeight: `${Pw.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Cw(`${cH}islandsTitle`)
              }), Tw && (0, Yo.jsx)("p", {
                children: Cw(`${cH}islandsSubtitle`, {
                  count: String(nw.length),
                  max: String(Kw.baf2IslandsMax)
                })
              })]
            }), (0, Yo.jsx)(mv.i, {
              ariaLabel: Cw(`${cH}islandsClose`),
              onClick: vw
            })]
          }), (0, Yo.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Ew && (0, Yo.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: cS(Cw, WS(Ew, SS(nw)), {
                island: iw
              })
            }), Tw && Vw.length > 0 && (0, Yo.jsx)(tH, {
              invites: Vw,
              actions: fw,
              full: pw,
              maxIslands: Kw.baf2IslandsMax,
              waitSeconds: Jw.switch,
              focus: hw,
              focused: uw,
              leave: Ow,
              declined: ww => {
                Mw((dw => new Set(dw).add(ww)))
              },
              t: Cw
            }), Tw && (0, Yo.jsxs)(Yo.Fragment, {
              children: [pw && (0, Yo.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Cw(`${cH}islandsFull`, {
                  max: String(Kw.baf2IslandsMax)
                })
              }), (0, Yo.jsx)("p", {
                className: "Baf2IslandsNote",
                children: cS(Cw, jw.key, jw.names)
              }), (0, Yo.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [nw.map((ww => {
                  const dw = ww.baf2IslandId;
                  return (0, Yo.jsx)(mH, {
                    card: ww,
                    keepOwn: aw,
                    coopOn: Aw,
                    openSocial: Ww,
                    blocked: Ew,
                    maxIslands: Kw.baf2IslandsMax,
                    serverNowMs: Uw,
                    nowMs: Hw,
                    actions: fw,
                    full: pw,
                    waits: Jw,
                    answered: Kw.baf2IslandsAnswered,
                    mode: (null === lw || void 0 === lw ? void 0 : lw.id) === dw ? lw.mode : null,
                    setMode: ww => {
                      mw(null === ww ? null : {
                        id: dw,
                        mode: ww
                      })
                    },
                    pending: DS(Dw.get(dw), ww, Hw),
                    onSent: (xw, sw) => {
                      Yw((Kw => {
                        const ow = {
                          atMs: Date.now(),
                          from: ww.baf2IslandName,
                          answer: xw
                        };
                        return new Map(Kw).set(dw, sw ? {
                          ...ow,
                          untilGone: sw
                        } : ow)
                      }))
                    },
                    leave: Ow,
                    switchTo: () => {
                      Sw.send(xd, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: dw
                      }), Ow()
                    },
                    t: Cw
                  }, dw)
                })), !pw && (0, Yo.jsx)(MH, {
                  cards: nw,
                  activeName: iw,
                  canStart: fw.change,
                  waitSeconds: Jw.change,
                  leave: Ow,
                  t: Cw
                })]
              })]
            })]
          })]
        })
      })
    }
    var VH = xw(5756);
    const IH = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        zd: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      NH = Object.keys(IH),
      PH = new Set([...Object.keys(kd), ...[...yd.Press.recipes, ...yd["Wire Mill"].recipes].map((ww => ww.output))]),
      yH = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      EH = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      fH = / Bar$|Alloy$/,
      JH = /Porkchop|Beef|Mutton|Venison|Steak/,
      pH = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const TH = (0, sw.memo)((function(ww) {
      let {
        item: dw,
        name: xw,
        amount: sw,
        selected: Kw,
        small: ow,
        onPick: vw
      } = ww;
      return (0, Yo.jsxs)("button", {
        type: "button",
        className: YK()("Baf2TermTile", {
          On: Kw,
          Small: ow
        }),
        "aria-label": `${xw}: ${sw}`,
        "aria-pressed": Kw,
        onClick: () => {
          vw(dw)
        },
        children: [(0, Yo.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2TermCount",
          children: Ho(sw, 1e4)
        }), !ow && (0, Yo.jsx)("span", {
          className: "Baf2TermName",
          children: xw
        })]
      })
    }));

    function UH(ww) {
      let {
        store: dw,
        close: xw,
        send: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), {
        isTouchScreen: vw
      } = (0, CK.o)(["isTouchScreen"]);
      ! function(ww) {
        const [dw, xw] = (0, sw.useState)(ww.version);
        (0, sw.useEffect)((() => (xw(ww.version), ww.subscribe((() => {
          xw(ww.version)
        })))), [ww])
      }(dw);
      const [Ow, Ww] = (0, sw.useState)("all"), [Sw, Cw] = (0, sw.useState)(!1), [Hw, bw] = (0, sw.useState)(""), [mw, Dw] = (0, sw.useState)(""), [Yw, tw] = (0, sw.useState)(null), [Mw, nw] = (0, sw.useState)(!1), [Vw, Iw, Nw] = function() {
        const ww = (0, sw.useRef)(null),
          [dw, xw] = (0, sw.useState)(!1),
          Kw = () => {
            const dw = ww.current;
            xw(null !== dw && dw.scrollLeft + dw.clientWidth < dw.scrollWidth - 1)
          };
        return (0, sw.useEffect)(Kw), (0, sw.useEffect)((() => {
          const dw = ww.current;
          if (!dw) return;
          const xw = new ResizeObserver(Kw);
          return xw.observe(dw), () => {
            xw.disconnect()
          }
        }), []), [ww, dw, Kw]
      }(), Pw = (0, sw.useMemo)((() => new Map), [ow]), yw = ww => {
        let dw = Pw.get(ww);
        return void 0 === dw && (dw = function(ww, dw) {
          const xw = /^(.+) \((.+)\)$/.exec(ww);
          return xw ? dw(xw[2], xw[1]) : ww
        }((0, ZK.h)(ow, ww), ((ww, dw) => ow("buildAFactory2Game:terminalTileKind", {
          kind: ww,
          base: dw
        }))), Pw.set(ww, dw)), dw
      }, Ew = dw.isReadOnly(), fw = Mw && !Ew, Jw = dw.recent(), pw = dw.items(), Tw = mw.trim().toLowerCase(), Uw = fw ? dw.heldItems(Yw) : ("recent" === Ow ? Jw : pw).filter((ww => {
        const dw = yw(ww);
        return ("all" === Ow || "recent" === Ow || function(ww) {
          return Ko(ww) ? "farm" : yH.test(ww) ? "nuclear" : fH.test(ww) ? "bars" : JH.test(ww) ? "farm" : EH.test(ww) ? "zd" : PH.has(ww) ? "parts" : pH.test(ww) ? "farm" : "other"
        }(ww) === Ow) && ("" === Tw || dw.toLowerCase().includes(Tw)) && ("" === Hw || dw.toUpperCase().startsWith(Hw))
      })), iw = new Set(pw.map((ww => yw(ww).charAt(0).toUpperCase()))), aw = ww => fw ? dw.heldAmount(ww) : dw.amount(ww), Aw = !fw && "recent" !== Ow && Jw.length > 0, jw = function(ww, dw) {
        return null !== ww && dw.includes(ww) ? ww : null
      }(Yw, Aw ? [...Uw, ...Jw] : Uw), hw = null === jw ? 0 : dw.amount(jw), qw = null === jw ? 0 : aw(jw), uw = (0, sw.useCallback)((ww => {
        tw((dw => dw === ww ? null : ww))
      }), []), rw = ww => qw > 0 || fw && null === jw && "fill" === ww && Uw.length > 0, lw = fw ? [
        ["one", ow("buildAFactory2Game:terminalStoreOne")],
        ["stack", ow("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", ow(null === jw ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", ow("buildAFactory2Game:terminalTakeOne")],
        ["stack", ow("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", ow("buildAFactory2Game:terminalFill")]
      ], kw = fw ? ow("buildAFactory2Game:terminalStoreEmpty") : "" !== Hw ? ow("buildAFactory2Game:terminalEmptyLetter", {
        letter: Hw
      }) : "" !== Tw ? ow("buildAFactory2Game:terminalEmptySearch", {
        query: mw
      }) : ow("buildAFactory2Game:terminalEmpty");
      return (0, Yo.jsx)(bv.d, {
        close: xw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              children: [(0, Yo.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: ow(dw.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Yo.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Yo.jsx)("span", {
                  className: YK()({
                    Off: fw
                  }),
                  children: ow("buildAFactory2Game:terminalSubtitle", {
                    count: String(dw.siloCount())
                  })
                }), !Ew && (0, Yo.jsx)("span", {
                  className: YK()({
                    Off: !fw
                  }),
                  children: ow("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Ew && (0, Yo.jsx)(VH.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: ow("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: ow("buildAFactory2Game:terminalModeStore")
              }],
              value: fw ? "store" : "take",
              onChange: ww => {
                nw("store" === ww), tw(null)
              },
              ariaLabel: ow("buildAFactory2Game:terminalModes")
            }), (0, Yo.jsx)(mv.i, {
              onClick: xw
            })]
          }), (0, Yo.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Yo.jsxs)("div", {
              className: YK()("Baf2TermTools", {
                Hidden: fw
              }),
              children: [(0, Yo.jsx)("div", {
                ref: Vw,
                className: YK()("Baf2TermChips", {
                  MoreRight: Iw
                }),
                onScroll: Nw,
                children: Sw ? (0, Yo.jsxs)(Yo.Fragment, {
                  children: [(0, Yo.jsx)("button", {
                    type: "button",
                    "aria-label": ow("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Cw(!1), bw("")
                    },
                    children: "\u2190"
                  }), [...iw].sort().map((ww => (0, Yo.jsx)("button", {
                    type: "button",
                    className: YK()({
                      On: Hw === ww
                    }),
                    onClick: () => {
                      bw(Hw === ww ? "" : ww)
                    },
                    children: ww
                  }, ww)))]
                }) : (0, Yo.jsxs)(Yo.Fragment, {
                  children: [(0, Yo.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Cw(!0)
                    },
                    children: ow("buildAFactory2Game:terminalLetters")
                  }), NH.map((ww => (0, Yo.jsx)("button", {
                    type: "button",
                    className: YK()({
                      On: Ow === ww
                    }),
                    onClick: () => {
                      Ww(ww)
                    },
                    children: ow(IH[ww])
                  }, ww)))]
                })
              }), !vw && (0, Yo.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: mw,
                placeholder: ow("buildAFactory2Game:terminalSearch"),
                "aria-label": ow("buildAFactory2Game:terminalSearch"),
                onChange: ww => {
                  Dw(ww.target.value)
                },
                onKeyDown: ww => {
                  ww.stopPropagation()
                }
              }), (0, Yo.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": ow("buildAFactory2Game:terminalResort"),
                title: ow("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  dw.resort()
                },
                children: "\u21c5"
              })]
            }), Aw && (0, Yo.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Yo.jsx)("span", {
                children: ow(IH.recent)
              }), Jw.map((ww => (0, Yo.jsx)(TH, {
                item: ww,
                name: yw(ww),
                amount: dw.amount(ww),
                selected: jw === ww,
                small: !0,
                onPick: uw
              }, ww)))]
            }), (0, Yo.jsx)("div", {
              className: "Baf2TermTiles",
              children: Uw.length > 0 ? Uw.map((ww => (0, Yo.jsx)(TH, {
                item: ww,
                name: yw(ww),
                amount: aw(ww),
                selected: jw === ww,
                onPick: uw
              }, ww))) : (0, Yo.jsx)("p", {
                className: "Baf2TermEmpty",
                children: kw
              })
            }), (0, Yo.jsxs)("div", {
              className: YK()("Baf2TermActions", {
                Hidden: fw && 0 === Uw.length
              }),
              children: [(0, Yo.jsx)("span", {
                className: "Baf2TermPicked",
                children: Ew ? (0, Yo.jsxs)(Yo.Fragment, {
                  children: [null !== jw && hw > 0 ? yw(jw) : ow("buildAFactory2Game:terminalVisiting"), (0, Yo.jsx)("small", {
                    children: ow("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== jw ? (0, Yo.jsxs)(Yo.Fragment, {
                  children: [yw(jw), (0, Yo.jsx)("small", {
                    children: ow("buildAFactory2Game:terminalStored", {
                      amount: hw.toLocaleString()
                    })
                  })]
                }) : ow(fw ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Ew && lw.map((ww => {
                let [xw, sw] = ww;
                const ow = "fill" === xw ? mv.m : mv.f;
                return (0, Yo.jsx)(ow, {
                  className: "Baf2TermTake",
                  disabled: !rw(xw),
                  onClick: () => {
                    (ww => {
                      rw(ww) && Kw(null === jw ? dw.putAll() : fw ? dw.put(ww, jw) : dw.take(ww, jw))
                    })(xw)
                  },
                  children: sw
                }, xw)
              }))]
            })]
          })]
        })
      })
    }

    function iH(ww) {
      let {
        kind: dw,
        icon: xw,
        label: sw,
        number: Kw,
        preview: ow,
        note: vw,
        tone: Ow = null,
        share: Ww,
        onExplain: Sw
      } = ww;
      return (0, Yo.jsxs)("button", {
        type: "button",
        className: YK()("NxLane", dw, {
          Warn: "warn" === Ow,
          Danger: "danger" === Ow
        }),
        onClick: Sw,
        children: [(0, Yo.jsxs)("span", {
          className: "NxLaneHead",
          children: [xw, (0, Yo.jsx)("span", {
            className: "NxLaneLabel",
            children: sw
          })]
        }), (0, Yo.jsxs)("span", {
          className: "NxLaneNum",
          children: [Kw, ow && (0, Yo.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", ow]
          })]
        }), (0, Yo.jsx)("span", {
          className: "NxLaneNote",
          children: vw
        }), void 0 !== Ww && (0, Yo.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Ww)) + "%"
          }
        })]
      })
    }

    function aH(ww) {
      let {
        kind: dw,
        step: xw,
        short: sw,
        planned: Kw
      } = ww;
      return (0, Yo.jsx)("i", {
        className: YK()("NxPipe", dw, `Step${xw}`, {
          Short: sw,
          Planned: Kw
        }),
        "aria-hidden": "true"
      })
    }

    function AH(ww) {
      let {
        max: dw,
        bands: xw,
        ticks: sw,
        now: Kw,
        settle: ow,
        settleTone: vw,
        onExplain: Ow
      } = ww;
      const Ww = ww => Math.max(0, Math.min(dw, ww)) / dw * 100 + "%";
      let Sw = 0;
      return (0, Yo.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Ow,
        children: [(0, Yo.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [xw.map((ww => {
            const dw = {
              bottom: Ww(Sw),
              height: `calc(${Ww(ww.upTo)} - ${Ww(Sw)})`
            };
            return Sw = ww.upTo, (0, Yo.jsx)("i", {
              className: YK()("NxGaugeBand", ww.kind),
              style: dw
            }, ww.kind)
          })), null !== Kw && (0, Yo.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Ww(Kw)
            }
          }), void 0 !== ow && null !== ow && (0, Yo.jsx)("i", {
            className: YK()("NxGaugeSettle", {
              Bad: "bad" === vw
            }),
            style: {
              bottom: Ww(ow)
            }
          })]
        }), (0, Yo.jsx)("span", {
          className: "NxGaugeTicks",
          children: sw.map((ww => (0, Yo.jsx)("small", {
            style: {
              bottom: Ww(ww)
            },
            children: ww
          }, ww)))
        })]
      })
    }

    function jH(ww) {
      const [dw, xw] = (0, sw.useState)(null), [Kw, ow] = (0, sw.useState)((() => {
        try {
          return null === window.localStorage.getItem(ww)
        } catch {
          return !1
        }
      })), vw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => () => {
        null !== vw.current && clearTimeout(vw.current)
      }), []);
      const Ow = (0, sw.useCallback)((dw => {
          xw(dw), ow(!1);
          try {
            window.localStorage.setItem(ww, "1")
          } catch {}
          null !== vw.current && clearTimeout(vw.current), vw.current = setTimeout((() => {
            vw.current = null, xw(null)
          }), 5e3)
        }), [ww]),
        Ww = (0, sw.useCallback)(((dw, xw) => {
          const sw = `${ww}:${dw}`;
          try {
            if (null !== window.localStorage.getItem(sw)) return;
            window.localStorage.setItem(sw, "1")
          } catch {
            return
          }
          Ow(xw)
        }), [Ow, ww]);
      return {
        explained: dw,
        hinting: Kw,
        explain: Ow,
        explainOnce: Ww
      }
    }

    function hH(ww) {
      let {
        text: dw,
        tone: xw,
        explained: sw
      } = ww;
      return (0, Yo.jsxs)("p", {
        className: YK()("NxStatus", null === sw ? xw : "Explain"),
        "aria-live": "polite",
        children: [null !== sw && (0, Yo.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== sw && void 0 !== sw ? sw : dw]
      })
    }
    const qH = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function uH(ww, dw) {
      const xw = Number(ww[dw]);
      return 1 === xw || 2 === xw || 3 === xw ? xw : 0
    }

    function rH(ww) {
      return !!WW("reactor", ww.baf2RxNeed) || void 0 !== ww.baf2RxLayout && ww.baf2RxNeed.some((ww => {
        let [dw, xw] = ww;
        return xw > 0 && qH.includes(dw)
      }))
    }
    const lH = "buildAFactory2Game:";

    function kH(ww) {
      let {
        status: dw,
        store: xw,
        busy: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)();
      return function(ww) {
        return 0 !== (ww.baf2RxFlags & qw) && (!ww.baf2RxFormed || void 0 !== ww.baf2RxLayout)
      }(dw) ? (0, Yo.jsx)(mv.m, {
        disabled: !rH(dw) || sw,
        onClick: () => {
          xw.tap("fill", (() => {
            xw.send("fill")
          }))
        },
        children: Kw(void 0 !== dw.baf2RxLayout ? `${lH}rxFillLayout` : `${lH}rxFill`)
      }) : null
    }

    function QH(ww) {
      let {
        status: dw,
        store: xw,
        readOnly: Kw,
        bare: ow = !1
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ow = dw.baf2RxLayout, [Ww, Sw, Cw] = dw.baf2RxDims, Hw = (0, sw.useMemo)((() => {
        if (void 0 === Ow) return 0;
        const ww = Uint8Array.from(Ow, ((ww, dw) => uH(Ow, dw)));
        return rO([Ww - 2, Sw - 2, Cw - 2], ww).max
      }), [Ow, Ww, Sw, Cw]);
      return void 0 === Ow ? null : (0, Yo.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!ow && (0, Yo.jsx)("span", {
          className: "Baf2RxHint",
          children: vw(`${lH}rxLayoutLine`, {
            amount: YW(Hw)
          })
        }), !Kw && (0, Yo.jsx)(mv.f, {
          onClick: () => {
            xw.send("layout", 0)
          },
          children: vw(`${lH}rxLayoutHide`)
        })]
      })
    }
    const RH = "buildAFactory2Game:",
      zH = {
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

    function eH(ww) {
      let {
        id: dw,
        title: xw,
        body: sw,
        bodyParams: Kw,
        yes: ow,
        cancel: vw,
        confirm: Ow
      } = ww;
      const {
        t: Ww
      } = (0, nK.I)();
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": dw,
        children: [(0, Yo.jsx)("h3", {
          id: dw,
          children: Ww(xw)
        }), (0, Yo.jsx)("p", {
          children: Ww(sw, Kw)
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Yo.jsx)(mv.h, {
            onClick: vw,
            children: Ww(`${RH}rxCancel`)
          }), (0, Yo.jsx)(mv.P, {
            onClick: Ow,
            children: Ww(ow)
          })]
        })]
      })
    }

    function GH(ww) {
      const [dw, xw] = (0, sw.useState)((() => ww.get()));
      return (0, sw.useEffect)((() => (xw(ww.get()), ww.subscribe((() => {
        xw(ww.get())
      })))), [ww]), dw
    }

    function FH(ww) {
      let {
        kind: dw,
        cap: xw,
        busy: Kw = !1,
        whyNot: ow = null,
        apart: vw
      } = ww;
      const {
        t: Ow
      } = (0, nK.I)(), [Ww, Sw] = (0, sw.useState)(!1), Cw = null !== ow, Hw = (0, sw.useRef)(null);
      if ((0, sw.useEffect)((() => {
          Cw && Sw(!1)
        }), [Cw]), (0, sw.useLayoutEffect)((() => {
          var ww;
          const dw = null === (ww = Hw.current) || void 0 === ww ? void 0 : ww.firstElementChild;
          Cw ? null === dw || void 0 === dw || dw.setAttribute("aria-disabled", "true") : Kw || null === dw || void 0 === dw || dw.removeAttribute("aria-disabled")
        })), !Ww || Cw) return (0, Yo.jsx)("span", {
        ref: Hw,
        className: "Baf2RxApartWrap",
        children: (0, Yo.jsx)(mv.h, {
          disabled: Kw,
          className: YK()({
            Baf2RxNotYet: Cw
          }),
          onClick: () => {
            ow ? ow() : Sw(!0)
          },
          children: Ow(`${RH}rxApart`)
        })
      });
      const bw = "battery" === dw,
        mw = void 0 === xw ? `${RH}batApartConfirmBodyPlan` : `${RH}batApartConfirmBody`;
      return (0, Yo.jsx)(eH, {
        id: `baf2ApartTitle_${dw}`,
        title: bw ? `${RH}batApartConfirmTitle` : `${RH}rxApartConfirmTitle`,
        body: bw ? mw : `${RH}rxApartConfirmBody`,
        bodyParams: void 0 === xw ? void 0 : {
          cap: xw
        },
        yes: `${RH}rxApart`,
        cancel: () => {
          Sw(!1)
        },
        confirm: () => {
          Sw(!1), vw()
        }
      })
    }

    function ZH(ww) {
      let {
        mood: dw,
        big: xw
      } = ww;
      const sw = zH[dw],
        Kw = [];
      return sw.rows.forEach(((ww, dw) => {
        for (let xw = 0; xw < ww.length; xw++) "." !== ww[xw] && Kw.push((0, Yo.jsx)("rect", {
          x: xw + 1,
          y: dw + 1,
          width: 1,
          height: 1,
          fill: "w" === ww[xw] ? "#8fd3ff" : sw.colour
        }, `${xw},${dw}`))
      })), (0, Yo.jsxs)("svg", {
        className: YK()("Baf2RxFace", {
          Big: xw,
          Alarm: "alarm" === dw
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Yo.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Yo.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Kw]
      })
    }

    function XH(ww) {
      return Co(ww, "+").replace("+", "")
    }

    function BH(ww) {
      let {
        kind: dw,
        dims: xw,
        cap: sw,
        disabled: Kw,
        compact: ow,
        resize: vw
      } = ww;
      const {
        t: Ow
      } = (0, nK.I)(), {
        min: Ww,
        max: Sw
      } = ix(dw), Cw = Math.min(sw, Sw), Hw = [`${RH}rxWide`, `${RH}rxTall`, `${RH}rxDeep`], bw = {
        w: String(xw[0]),
        h: String(xw[1]),
        d: String(xw[2]),
        blocks: String(DW(dw, xw))
      };
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Yo.jsx)("div", {
          className: "Baf2RxSteppers",
          children: xw.map(((ww, dw) => {
            const ow = sw => {
                const Kw = [xw[0], xw[1], xw[2]];
                Kw[dw] = ww + sw, vw(Kw)
              },
              bw = ww >= Cw;
            return (0, Yo.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Yo.jsx)("button", {
                type: "button",
                "aria-label": Ow(`${RH}rxSmaller`),
                disabled: Kw || ww <= Ww,
                onClick: () => {
                  ow(-1)
                },
                children: "\u2212"
              }), (0, Yo.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ww, (0, Yo.jsx)("small", {
                  children: Ow(Hw[dw])
                })]
              }), (0, Yo.jsx)("button", {
                type: "button",
                "aria-label": Ow(`${RH}rxBigger`),
                disabled: Kw || bw,
                onClick: () => {
                  ow(1)
                },
                children: bw && sw < Sw ? "\ud83d\udd12" : "+"
              })]
            }, Hw[dw])
          }))
        }), !ow && (0, Yo.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === dw ? Ow(`${RH}rxSizeLine`, {
            ...bw,
            water: String(mW(xw))
          }) : Ow(`${RH}batSizeLine`, bw)
        })]
      })
    }

    function LH(ww) {
      let {
        on: dw,
        label: xw,
        disabled: sw,
        locked: Kw,
        pending: ow,
        toggle: vw
      } = ww;
      return (0, Yo.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": dw,
        disabled: sw,
        "aria-disabled": Kw || void 0,
        className: YK()("Baf2RxSwitch", {
          On: dw,
          Locked: Kw,
          Pending: ow
        }),
        onClick: vw,
        children: [(0, Yo.jsx)("span", {
          className: "Baf2RxKnob"
        }), xw]
      })
    }
    const gH = "buildAFactory2Game:",
      wb = .95;

    function db(ww, dw) {
      return 0 !== (ww.baf2RxFlags & dw)
    }

    function xb(ww) {
      return "cryo" === ww ? vd.u : vd.y
    }

    function sb(ww) {
      var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw;
      return ww.baf2RxCryo ? {
        eb: "cryo",
        usePerS: null !== (Kw = ww.baf2RxCryoUse) && void 0 !== Kw ? Kw : 0,
        needPerS: null !== (ow = ww.baf2RxCryoNeed) && void 0 !== ow ? ow : 0,
        inPerS: null !== (vw = ww.baf2RxCryoIn) && void 0 !== vw ? vw : 0,
        stored: null !== (Ow = ww.baf2RxCryoStored) && void 0 !== Ow ? Ow : 0,
        makersShort: null !== (Ww = ww.baf2RxMixersShort) && void 0 !== Ww ? Ww : 0,
        waterBeside: null !== (Sw = ww.baf2RxWaterUse) && void 0 !== Sw ? Sw : 0,
        pct: ww.baf2RxWater
      } : {
        eb: "water",
        usePerS: null !== (dw = ww.baf2RxWaterUse) && void 0 !== dw ? dw : 0,
        needPerS: null !== (xw = ww.baf2RxWaterNeed) && void 0 !== xw ? xw : 0,
        inPerS: ww.baf2RxWaterIn,
        stored: ww.baf2RxWaterStored,
        makersShort: null !== (sw = ww.baf2RxCondensersShort) && void 0 !== sw ? sw : 0,
        waterBeside: 0,
        pct: ww.baf2RxWater
      }
    }

    function Kb(ww) {
      const dw = "running" === ww.baf2RxState || "idle" === ww.baf2RxState;
      return ww.baf2RxFormed && ww.baf2RxTarget !== ww.baf2RxThrottle && dw ? ob(ww, ww.baf2RxTarget) : null
    }

    function ob(ww, dw) {
      const [xw, sw, Kw, , , , ow, , vw] = ww.baf2RxStats, Ow = db(ww, jw), Ww = sb(ww), Sw = Ww.pct / 100, {
        gen: Cw,
        out: Hw,
        load: bw
      } = function(ww, dw, xw, sw) {
        const Kw = xw ? iO : 1,
          ow = Math.min(ww.fuelHeat * Kw * Math.max(0, Math.min(1, dw)), ww.size * Kw);
        return {
          gen: ow,
          out: ow,
          load: BO(ow, ww.cooling, sw)
        }
      }({
        fuelHeat: xw,
        cooling: sw,
        size: Kw
      }, dw / 100, Ow, Sw), mw = gO(ow || uO(...ww.baf2RxDims)), Dw = ww.baf2RxHeat, Yw = Math.abs(bw - Dw), tw = function(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vd.y;
        const ow = xw ? iO : 1,
          vw = Math.min(ww.fuelHeat * ow * dw / 100, ww.size * ow),
          Ow = vw,
          Ww = ww.fuelHeat * ow,
          Sw = ww.cooling * XO(sw.pct / 100),
          Cw = Ww > 0 && Sw < ww.size * ow ? Math.floor(100 * Sw / Ww) : 100,
          Hw = vw * Kw - sw.inPerS;
        return {
          out: Ow,
          hotAbove: Cw >= 100 ? null : Math.max(0, Cw),
          waterSecs: sw.pct >= 100 && Hw > 1e-6 ? Math.max(0, sw.stored) / Hw : null
        }
      }({
        fuelHeat: xw,
        cooling: sw,
        size: Kw
      }, dw, Ow, {
        pct: Ww.pct,
        inPerS: Ww.inPerS,
        stored: Ww.stored
      }, xb(Ww.eb));
      return {
        pct: dw,
        out: Hw,
        coolPerS: Cw * xb(Ww.eb),
        pelletsPerMin: vw > 0 ? Hw / vw * 60 : 0,
        settle: bw,
        settleS: Yw > 2 ? mw * Math.log(Yw / 2) : 0,
        overheatS: bw > 100 && Dw < 100 ? mw * Math.log((bw - Dw) / (bw - 100)) : null,
        hotAbove: tw.hotAbove,
        coolantSecs: tw.waterSecs
      }
    }

    function vb(ww) {
      return ww.baf2RxThrottle <= 0 && "running" !== ww.baf2RxState ? 0 : ob(ww, ww.baf2RxTarget).pelletsPerMin / 60
    }

    function Ob(ww, dw) {
      if (ww <= 0 || dw <= 0) return 0;
      const xw = ww / dw;
      return xw < .25 ? 1 : xw < .5 ? 2 : xw < .8 ? 3 : 4
    }

    function Wb(ww, dw) {
      const xw = {};
      for (const [sw, Kw] of Object.entries(dw.params)) xw[sw] = "time" === sw ? mo(ww, Kw) : "amount" === sw ? YW(Kw) : String(Math.round(Kw));
      return ww(dw.key, xw)
    }

    function Sb(ww, dw) {
      return {
        key: `${gH}${ww}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: dw
      }
    }

    function Cb(ww) {
      var dw;
      const xw = db(ww, jw),
        sw = "running" === ww.baf2RxState,
        Kw = sW(ww),
        ow = ww.baf2RxHeat;
      var vw;
      if (sw && ow > TO) return {
        key: null !== (vw = Kw.fix) && void 0 !== vw ? vw : `${gH}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Ow = sw ? ob(ww, ww.baf2RxTarget).coolantSecs : null,
        Ww = "cryo" === sb(ww).eb;
      if (null !== Ow && Ow >= 1 && Ow <= 30) return Sb(Ww ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Sw = hO(uO(...ww.baf2RxDims)).waste,
        Cw = sw ? SW(ww, Sw, vb(ww)).fullInS : null;
      if (null !== Cw && Cw <= 120 && ww.baf2RxWaste >= .5 * Sw) return Sb("rxWarnWaste", "warn");
      if (null !== Ow && Ow >= 1) return Sb(Ww ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Ow
      });
      const Hw = "noWater" === ww.baf2RxState && ow > TO;
      if (ww.baf2RxDamage >= 1 && !Hw) return Sb("rxDamagedHeals", "warn", {
        pct: ww.baf2RxDamage
      });
      if (ww.baf2RxCryoCut) return Sb("rxFix_cryoCut", "warn");
      const bw = sb(ww);
      if ("noWater" === ww.baf2RxState && "cryo" === bw.eb) return Sb("noWater" === ww.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const mw = Kw.fix === `${gH}rxFix_scramCool` || "idle" === ww.baf2RxState && ww.baf2RxTarget <= 0;
      if (mw && ww.baf2RxFuel <= 0) return Sb("rxFix_noFuel", "warn");
      if (mw && ww.baf2RxWaterIn <= 0 && (null !== (dw = ww.baf2RxCryoIn) && void 0 !== dw ? dw : 0) <= 0) return Sb("rxFix_noWater", "warn");
      const Dw = Kw.fix === `${gH}rxFix_scramCool` ? oW(ww) : null;
      if (null !== Dw) return {
        key: Dw.key,
        params: {
          amount: Dw.amount
        },
        tone: "info"
      };
      if ("running" !== ww.baf2RxState && "idle" !== ww.baf2RxState && null !== Kw.fix) return {
        key: Kw.fix,
        params: {},
        tone: "scram" === ww.baf2RxState ? "info" : Hw ? "bad" : "warn"
      };
      var Yw;
      if ("idle" === ww.baf2RxState && ww.baf2RxTarget <= 0) return {
        key: null !== (Yw = Kw.fix) && void 0 !== Yw ? Yw : `${gH}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const tw = ww.baf2RxCryoStarved;
      if ("cryo" === bw.eb && tw && bw.needPerS > 0 && bw.usePerS < wb * bw.needPerS) return Sb("noWater" === tw ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Mw = "cryo" === bw.eb,
        nw = bw.needPerS > 0 && bw.usePerS < wb * bw.needPerS;
      if (Mw ? nw || bw.makersShort > 0 && bw.pct < 100 : bw.pct < 100) {
        const dw = Mw && nw ? Math.floor(100 * bw.usePerS / bw.needPerS) : Math.min(100, bw.pct);
        if (bw.makersShort > 0) {
          return Sb(`${Mw?"rxCryoShortLine":"rxWaterShortLine"}${1===bw.makersShort?"One":""}${!Mw&&ww.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: dw,
            count: bw.makersShort
          })
        }
        return Sb(Mw ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: dw
        })
      }
      const Vw = function(ww) {
        const [dw, xw, sw] = ww.baf2RxStats, Kw = sb(ww), ow = LO({
          fuelHeat: dw,
          cooling: xw,
          size: sw
        }, "cryo" === Kw.eb ? vd.i : 1, !0);
        return Math.max(0, ow * xb(Kw.eb) - Kw.inPerS)
      }(ww);
      if (xw && Vw > 0) return Sb("cryo" === bw.eb ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Vw)
      });
      if (ow >= FO) return Sb("rxHotLine", "warn");
      const Iw = ob(ww, ww.baf2RxTarget);
      var Nw;
      if (null !== Iw.overheatS) return Sb("rxWillOverheat", "bad", {
        pct: ww.baf2RxTarget,
        time: Iw.overheatS,
        safe: null !== (Nw = Iw.hotAbove) && void 0 !== Nw ? Nw : 100
      });
      if (Math.abs(Iw.settle - ow) >= 3) return Sb("rxSettling", "info", {
        pct: ww.baf2RxTarget,
        heat: Math.round(Iw.settle),
        time: Iw.settleS
      });
      const Pw = oW(ww);
      if (null !== Pw) return {
        key: Pw.key,
        params: {
          amount: Pw.amount
        },
        tone: "info"
      };
      const yw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== dw && ("running" !== dw || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ww.rods ? `${wW}rxLimitNoRods` : `${wW}rxLimit_${GO(ww)}`
      }({
        rods: ww.baf2RxStats[3],
        ...KW(ww)
      }, ww.baf2RxState, ww.baf2RxOut >= wb * ww.baf2RxMaxNow, !1);
      if (yw === `${gH}rxLimit_size`) {
        const [dw, , xw, sw] = ww.baf2RxStats, Kw = sw > 0 && dw > 0 ? Math.ceil(xw / (dw / sw) - 1e-9) : sw, ow = ww.baf2RxDims.every((ww => ww >= ix("reactor").max));
        if (Kw < sw) return Sb(ow ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Kw,
          have: sw
        });
        if (ow) return Sb("rxLimit_sizeMax", "info")
      }
      return null !== yw ? {
        key: yw,
        params: {},
        tone: "info"
      } : Sb("rxSteady", "ok", {
        pct: ww.baf2RxTarget
      })
    }

    function Hb(ww) {
      var dw;
      if (ww.melted) return Sb("rxMeltedBody", "bad");
      if (-1 === ww.bad) return Sb("rxFix_noRoom", "warn");
      if (ww.bad > 0) return Sb(1 === ww.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ww.bad
      });
      if (ww.left > 0) {
        const dw = 1 === ww.left ? "One" : "";
        return Sb(ww.canFill ? `rxPlanLeft${dw}` : `rxPlanLeftNoFill${dw}`, "info", {
          count: ww.left
        })
      }
      if (0 === ww.rods) return Sb("rxLimitNoRods", "warn");
      const xw = null !== (dw = ww.idle) && void 0 !== dw ? dw : 0;
      return xw > 0 ? Sb(1 === xw ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: xw
      }) : Sb("rxPlanReady", "ok")
    }

    function bb(ww) {
      return Math.floor(Math.max(0, ww[1] - 1) / 2)
    }

    function mb(ww) {
      if (ww >= kO && ww < QO) {
        const dw = ww - kO;
        return {
          key: 0 === dw ? `${gH}rxWhy_rodAlone` : 1 === dw ? `${gH}rxWhy_rodOne` : `${gH}rxWhy_rod`,
          params: {
            count: String(dw),
            heat: String(IO * (1 + NO * dw))
          }
        }
      }
      return ww === QO ? {
        key: `${gH}rxWhy_channel`,
        params: {
          amount: String(yO)
        }
      } : ww === RO ? {
        key: `${gH}rxWhy_deadChannel`,
        params: {}
      } : ww === zO ? {
        key: `${gH}rxWhy_graphite`,
        params: {}
      } : {
        key: `${gH}rxWhy_core`,
        params: {}
      }
    }
    const Db = "buildAFactory2Game:";

    function Yb(ww, dw) {
      return 0 !== (ww.baf2RxFlags & dw)
    }

    function tb(ww) {
      let {
        status: dw,
        pending: xw,
        store: sw,
        explain: Kw
      } = ww;
      const {
        t: ow
      } = (0, nK.I)(), vw = Yb(dw, Aw), Ow = dw.baf2RxTarget, Ww = dw.baf2RxThrottle, Sw = function(ww) {
        return {
          press: () => {
            ww.throttlePress()
          },
          drag: dw => {
            ww.throttleDrag(dw)
          },
          release: () => {
            ww.throttleRelease()
          }
        }
      }(sw), Cw = null === (Hw = ob(dw, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Hw - 10),
        red: Hw
      };
      var Hw;
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2RxThrottle", {
          Off: vw
        }),
        "data-click-sound": vw ? "on" : void 0,
        onClick: () => {
          vw && Kw(`${Db}rxWhy_startFirst`)
        },
        children: [(0, Yo.jsx)("span", {
          className: "HideNarrow",
          children: ow(`${Db}rxThrottle`)
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Yo.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Ow,
            disabled: vw,
            style: vw ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": ow(`${Db}rxThrottle`),
            onPointerDown: () => {
              Sw.press();
              const ww = () => {
                window.removeEventListener("pointerup", ww), window.removeEventListener("pointercancel", ww), Sw.release()
              };
              window.addEventListener("pointerup", ww), window.addEventListener("pointercancel", ww)
            },
            onKeyUp: Sw.release,
            onChange: ww => {
              Sw.drag(Number(ww.target.value))
            }
          }), (0, Yo.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Cw.amber}%, #ffb020 ${Cw.amber}% ${Cw.red}%, #ff3b30 ${Cw.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Yo.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Ww}% + ${8*(1-Ww/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Yo.jsxs)("b", {
          children: [`${Ow}%`, (0, Yo.jsx)("i", {
            className: YK()("Baf2RxPendingDot", {
              On: xw
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function cb(ww) {
      let {
        status: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), sw = ob(dw, dw.baf2RxTarget), Kw = sb(dw).eb, ow = xw("cryo" === Kw ? `${Db}rxRateCryo` : `${Db}rxRateWater`, {
        rate: XH(sw.coolPerS)
      }), vw = xw(`${Db}rxChain`, {
        pct: String(dw.baf2RxTarget),
        out: YW(sw.out),
        heat: String(Math.round(sw.settle)),
        coolant: ow
      }), Ow = null !== sw.coolantSecs ? sw.coolantSecs >= 1 ? xw("cryo" === Kw ? `${Db}rxThrottleCryoOut` : `${Db}rxThrottleWaterOut`, {
        time: mo(xw, sw.coolantSecs)
      }) : xw("cryo" === Kw ? `${Db}rxThrottleCryoDry` : `${Db}rxThrottleWaterDry`) : null;
      return (0, Yo.jsxs)("p", {
        className: "Baf2RxChain",
        children: [vw, null !== Ow ? (0, Yo.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Ow]
        }) : (0, Yo.jsxs)("span", {
          children: [" \xb7 ", xw(`${Db}rxChainPellets`, {
            amount: tW(sw.pelletsPerMin)
          })]
        })]
      })
    }

    function Mb(ww) {
      let {
        view: dw,
        store: xw,
        explain: Kw,
        explainOnce: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), {
        status: Ow
      } = dw, [Ww, Sw] = (0, sw.useState)(!1), Cw = Yb(Ow, Aw), bw = Yb(Ow, jw), mw = !Yb(Ow, uw), Dw = Ow.baf2RxHeat > 100;
      return (0, Yo.jsxs)(Yo.Fragment, {
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Yo.jsx)(tb, {
            status: Ow,
            pending: dw.throttlePending,
            store: xw,
            explain: Kw
          }), (0, Yo.jsx)(LH, {
            on: bw,
            label: bw ? vw(`${Db}rxOdLeft`, {
              time: mo(vw, Ow.baf2RxOdLeft)
            }) : vw(`${Db}rxOverdrive`),
            locked: mw,
            pending: 0 !== (dw.pendingFlags & jw),
            toggle: () => {
              mw ? Kw(`${Db}rxOverdriveTier`, {
                amount: String(Hw(13))
              }) : bw ? xw.setFlag(jw, !1) : dw.odConfirmed ? xw.setFlag(jw, !0) : Sw(!0)
            }
          }), Cw || dw.startGuard ? (0, Yo.jsx)(mv.r, {
            disabled: dw.busy.has("start") || dw.startGuard,
            onClick: () => {
              xw.tap("start", (() => {
                xw.setFlag(Aw, !1)
              }))
            },
            children: vw(dw.startGuard ? `${Db}rxStarting` : `${Db}rxStart`)
          }) : (0, Yo.jsx)("span", {
            className: YK()("Baf2RxScram", {
              Pulse: Dw
            }),
            children: (0, Yo.jsx)(mv.P, {
              onClick: () => {
                xw.shutDown()
              },
              children: vw(`${Db}rxScram`)
            })
          })]
        }), (0, Yo.jsx)(cb, {
          status: Ow
        }), Ww && (0, Yo.jsx)(eH, {
          id: "baf2RxOdTitle",
          title: `${Db}rxOdConfirmTitle`,
          body: `${Db}rxOdConfirmBody`,
          yes: `${Db}rxOdConfirm`,
          cancel: () => {
            Sw(!1)
          },
          confirm: () => {
            Sw(!1), xw.tap("odConfirm", (() => {
              xw.confirmOverdrive(), xw.setFlag(jw, !0)
            })), ow(`${Db}rxWhy_overdrive`)
          }
        })]
      })
    }

    function nb(ww) {
      let {
        view: dw,
        store: xw,
        keepSize: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), {
        status: ow
      } = dw;
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Yo.jsx)(BH, {
          kind: "reactor",
          dims: dw.dims,
          cap: ow.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ww => {
            xw.resize(ww)
          }
        }), sw ? (0, Yo.jsx)(mv.h, {
          onClick: sw,
          children: Kw(`${Db}rxKeepSize`)
        }) : (0, Yo.jsxs)(Yo.Fragment, {
          children: [(0, Yo.jsx)(LH, {
            on: dw.guide,
            label: Kw(`${Db}rxGuide`),
            toggle: () => {
              xw.toggleGuide()
            }
          }), Yb(ow, lw) && (0, Yo.jsx)(LH, {
            on: dw.starter,
            label: Kw(`${Db}rxStarter`),
            toggle: () => {
              xw.toggleStarter()
            }
          }), (0, Yo.jsx)(kH, {
            status: ow,
            store: xw,
            busy: dw.busy.has("fill")
          })]
        })]
      })
    }

    function Vb(ww) {
      let {
        need: dw,
        kind: xw = "reactor",
        explain: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), ow = dw.length <= 3, vw = dw.reduce(((ww, dw) => {
        let [, xw] = dw;
        return ww + xw
      }), 0);
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2RxParts", {
          Compact: !ow
        }),
        "data-click-sound": "on",
        onClick: () => {
          sw("battery" === xw ? `${Db}batWhy_store` : `${Db}rxShellHint`)
        },
        children: [vw > 0 && (0, Yo.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === vw ? Kw(`${Db}rxBlocksOne`) : Kw(`${Db}rxBlocks`, {
            blocks: String(vw)
          })
        }), 0 === dw.length ? (0, Yo.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Kw("battery" === xw ? `${Db}batPartsDone` : `${Db}rxShellDone`)
        }) : OW(dw).map((ww => {
          let [dw, xw, sw] = ww;
          const vw = function(ww) {
            const dw = bW[ww];
            if (void 0 === dw) return null;
            const [xw, sw, Kw] = CW[dw].colour.map((ww => Math.round(255 * ww)));
            return `rgb(${xw}, ${sw}, ${Kw})`
          }(dw);
          return (0, Yo.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, ZK.h)(Kw, dw),
            children: [(0, Yo.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === vw ? {
                visibility: "hidden"
              } : {
                background: vw
              },
              title: Kw(`${Db}rxShopGhost`)
            }), (0, Yo.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Yo.jsx)(IK.e, {
                itemName: dw,
                amount: 0
              })
            }), (0, Yo.jsx)("span", {
              className: "Baf2RxChipName",
              children: ow ? `${xw} ${Ow=(0,ZK.h)(Kw,dw),Ow.replace(/^(Reactor|Battery) (?=\S)/,"")}` : xw
            }), sw >= xw ? (0, Yo.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Yo.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: ow ? Kw(`${Db}rxShopShort`, {
                count: String(xw - sw)
              }) : "\u2212" + (xw - sw)
            })]
          }, dw);
          var Ow
        }))]
      })
    }
    const Ib = "buildAFactory2Game:";

    function Nb(ww) {
      var dw, xw, Kw, ow, vw, Ow, Ww;
      let {
        store: Sw,
        close: Cw
      } = ww;
      const {
        t: Hw
      } = (0, nK.I)(), bw = Ev(), mw = GH(Sw), {
        explained: Dw,
        explain: Yw
      } = jH("baf2RxExplained"), tw = (0, sw.useCallback)(((ww, dw) => {
        Yw(Hw(ww, dw))
      }), [Yw, Hw]), Mw = null === mw || void 0 === mw ? void 0 : mw.status, nw = !0 === (null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatReadOnly), Vw = ww => {
        Mw && bw.send(iw, aw(Mw.baf2BatAt, ww))
      }, [Iw, Nw, Pw] = null !== (dw = null === mw || void 0 === mw ? void 0 : mw.dims) && void 0 !== dw ? dw : [0, 0, 0], yw = YW(null !== (xw = null === mw || void 0 === mw ? void 0 : mw.capacity) && void 0 !== xw ? xw : 0), Ew = !0 === (null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatFormed), fw = null !== (Kw = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatStored) && void 0 !== Kw ? Kw : 0, Jw = Math.max(1, null !== (ow = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatIslandCap) && void 0 !== ow ? ow : 1), pw = Math.min(100, 100 * fw / Jw), Tw = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatNetPerS, Uw = function(ww, dw, xw) {
        return xw > 0 && dw >= xw ? "full" : void 0 !== ww && ww >= .05 ? "charging" : void 0 !== ww && ww <= -.05 && dw > 0 ? "draining" : "steady"
      }(Tw, fw, null !== (vw = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatIslandCap) && void 0 !== vw ? vw : 0), Aw = null !== (Ow = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatMadePerS) && void 0 !== Ow ? Ow : 0, jw = null !== (Ww = null === Mw || void 0 === Mw ? void 0 : Mw.baf2BatUsedPerS) && void 0 !== Ww ? Ww : 0;
      let hw, qw = {},
        uw = "info";
      if (Mw)
        if (Ew) "charging" === Uw ? (hw = `${Ib}batLine_charging`, qw = {
          time: mo(Hw, (Jw - fw) / Math.max(.05, null !== Tw && void 0 !== Tw ? Tw : 0))
        }, uw = "ok") : "draining" === Uw ? (hw = `${Ib}batLine_draining`, qw = {
          time: mo(Hw, fw / Math.max(.05, -(null !== Tw && void 0 !== Tw ? Tw : 0)))
        }, uw = "warn") : hw = "full" === Uw ? `${Ib}batLine_full` : fw <= 0 && jw > 0 ? `${Ib}batLine_empty` : `${Ib}batLine_steady`;
        else {
          var rw;
          const ww = Hb({
            left: Mw.baf2BatNeed.reduce(((ww, dw) => {
              let [, xw] = dw;
              return ww + xw
            }), 0),
            bad: Mw.baf2BatBad,
            rods: 1,
            canFill: !0 === Mw.baf2BatCanFill,
            melted: !1
          });
          hw = ww.key, qw = {
            count: String(null !== (rw = ww.params.count) && void 0 !== rw ? rw : 0)
          }, uw = ww.tone
        }
      else hw = `${Ib}batLine_steady`;
      const lw = Math.max(Aw, jw, 1);
      return (0, Yo.jsx)(bv.d, {
        close: Cw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Yo.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Yo.jsx)(IK.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Yo.jsxs)("div", {
                children: [(0, Yo.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Hw(`${Ib}batTitle`)
                }), Mw && (0, Yo.jsxs)("p", {
                  className: YK()("Baf2RxSubtitle", {
                    good: Ew && "charging" === Uw,
                    warn: Ew && "draining" === Uw
                  }),
                  children: [Iw, "\xd7", Nw, "\xd7", Pw, " \xb7 ", Hw(Ew ? `${Ib}batState_${Uw}` : `${Ib}rxSubPlanShort`)]
                })]
              })]
            }), (0, Yo.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Mw && !nw && (0, Yo.jsx)(FH, {
                kind: "battery",
                cap: Ew ? yw : void 0,
                busy: null === mw || void 0 === mw ? void 0 : mw.busy.has("apart"),
                apart: () => {
                  Sw.tap("apart", (() => {
                    Vw("apart")
                  }))
                }
              }), (0, Yo.jsx)(mv.i, {
                onClick: Cw
              })]
            })]
          }), mw && Mw && (0, Yo.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Yo.jsxs)("div", {
              className: YK()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Ew
              }),
              children: [(0, Yo.jsx)(iH, {
                kind: "Power",
                label: Hw(`${Ib}batMade`),
                number: Ew ? `\u26a1 ${YW(Aw)}/s` : "\u2014",
                note: Hw(`${Ib}batMadeNote`),
                share: Ew ? Aw / lw : void 0,
                onExplain: () => {
                  tw(`${Ib}batWhy_made`)
                }
              }), (0, Yo.jsx)(aH, {
                kind: "Power",
                step: Ew ? Ob(Aw, lw) : 0,
                planned: !Ew
              }), (0, Yo.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  tw(`${Ib}batWhy_store`)
                },
                children: [(0, Yo.jsx)(AH, {
                  max: 100,
                  bands: [{
                    upTo: Ew ? pw : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Yo.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Yo.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Ew ? Hw(`${Ib}batStoredOf`, {
                      amount: YW(fw),
                      cap: YW(Mw.baf2BatIslandCap)
                    }) : Hw(`${Ib}batWillHold`, {
                      cap: yw
                    })
                  }), (0, Yo.jsx)("span", {
                    children: Hw(`${Ib}batAdds`, {
                      cap: yw
                    })
                  }), Ew && (0, Yo.jsx)("small", {
                    children: Hw(`${Ib}batBreakNote`, {
                      cap: yw
                    })
                  })]
                })]
              }), (0, Yo.jsx)(aH, {
                kind: "Power",
                step: Ew ? Ob(jw, lw) : 0,
                planned: !Ew
              }), (0, Yo.jsx)(iH, {
                kind: "Power",
                label: Hw(`${Ib}batUsed`),
                number: Ew ? `\u26a1 ${YW(jw)}/s` : "\u2014",
                note: Hw(`${Ib}batUsedNote`),
                share: Ew ? jw / lw : void 0,
                onExplain: () => {
                  tw(`${Ib}batWhy_used`)
                }
              })]
            }), (0, Yo.jsx)(hH, {
              text: Hw(hw, qw),
              tone: uw,
              explained: Dw
            }), nw ? (0, Yo.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Hw(`${Ib}rxNotYours`)
            }) : !Ew && (0, Yo.jsxs)(Yo.Fragment, {
              children: [(0, Yo.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Yo.jsx)(BH, {
                  kind: "battery",
                  dims: mw.dims,
                  cap: Mw.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ww => {
                    Sw.resize(ww)
                  }
                }), (0, Yo.jsx)(LH, {
                  on: mw.guide,
                  label: Hw(`${Ib}rxGuide`),
                  toggle: () => {
                    Sw.toggleGuide()
                  }
                }), Mw.baf2BatCanFill && (0, Yo.jsx)(mv.m, {
                  disabled: !WW("battery", Mw.baf2BatNeed) || mw.busy.has("fill"),
                  onClick: () => {
                    Sw.tap("fill", (() => {
                      Vw("fill")
                    }))
                  },
                  children: Hw(`${Ib}rxFill`)
                })]
              }), (0, Yo.jsx)(Vb, {
                need: Mw.baf2BatNeed,
                kind: "battery",
                explain: tw
              })]
            })]
          })]
        })
      })
    }
    const Pb = "buildAFactory2Game:",
      yb = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Eb(ww, dw) {
      return ww === lO ? null : dw ? "#4a4440" : ww < QO ? yb[ww - kO] : ww === QO ? "#3fd0f0" : ww === RO ? "#2c3e4c" : "#55585e"
    }

    function fb(ww) {
      let {
        inner: dw,
        looks: xw,
        layer: sw,
        setLayer: Kw,
        glow: ow,
        melted: vw,
        explain: Ow
      } = ww;
      const {
        t: Ww
      } = (0, nK.I)(), [Sw, Cw, Hw] = dw, bw = Math.max(0, Math.min(Cw - 1, sw)), mw = [];
      for (let Yw = 0; Yw < Hw; Yw++)
        for (let ww = 0; ww < Sw; ww++) {
          var Dw;
          const dw = null !== (Dw = xw[(bw * Hw + Yw) * Sw + ww]) && void 0 !== Dw ? Dw : lO,
            sw = Eb(dw, vw),
            Kw = dw >= kO && dw < QO;
          mw.push(null === sw ? (0, Yo.jsx)("circle", {
            cx: ww + .5,
            cy: Yw + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ww},${Yw}`) : (0, Yo.jsx)("rect", {
            x: ww + .06,
            y: Yw + .06,
            width: .88,
            height: .88,
            fill: sw,
            opacity: Kw && !vw ? .5 + .5 * ow : 1,
            "data-click-sound": "on",
            onClick: ww => {
              ww.stopPropagation();
              const xw = mb(dw);
              Ow(xw.key, xw.params)
            }
          }, `${ww},${Yw}`))
        }
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Yo.jsx)("svg", {
          className: YK()("Baf2RxMapGrid", {
            Melted: vw
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,Sw)} ${Math.max(1,Hw)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Ww(`${Pb}rxWhy_core`),
          onClick: () => {
            Ow(`${Pb}rxWhy_core`, {})
          },
          children: mw
        }), Cw > 1 && (0, Yo.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Yo.jsx)("button", {
            type: "button",
            "aria-label": Ww(`${Pb}rxLayerDown`),
            disabled: bw <= 0,
            onClick: () => {
              Kw(bw - 1)
            },
            children: "\u25bc"
          }), (0, Yo.jsxs)("span", {
            children: [(0, Yo.jsx)("span", {
              className: "HideNarrow",
              children: Ww(`${Pb}rxLayer`, {
                n: String(bw + 1),
                of: String(Cw)
              })
            }), (0, Yo.jsx)("span", {
              className: "ShowNarrow",
              children: Ww(`${Pb}rxLayerShort`, {
                n: String(bw + 1),
                of: String(Cw)
              })
            })]
          }), (0, Yo.jsx)("button", {
            type: "button",
            "aria-label": Ww(`${Pb}rxLayerUp`),
            disabled: bw >= Cw - 1,
            onClick: () => {
              Kw(bw + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Jb = "buildAFactory2Game:",
      pb = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: UO,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: xW,
        kind: "red"
      }],
      Tb = [50, UO, 100];

    function Ub(ww) {
      let {
        stats: dw,
        t: xw,
        explain: sw
      } = ww;
      const Kw = GO(dw),
        ow = Math.max(1, dw.fuelHeat, dw.cooling, dw.size),
        vw = [
          ["fuel", `${Jb}rxBarRods`, dw.fuelHeat],
          ["cooling", `${Jb}rxBarCooling`, dw.cooling],
          ["size", `${Jb}rxBarSize`, dw.size]
        ];
      return (0, Yo.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          sw(`${Jb}rxWhy_bars`)
        },
        children: [(0, Yo.jsx)("span", {
          className: "Baf2RxMostLine",
          children: xw(`${Jb}rxMost`, {
            amount: YW(Math.min(dw.fuelHeat, dw.cooling, dw.size))
          })
        }), (0, Yo.jsx)("span", {
          className: "Baf2RxMostBars",
          children: vw.map((ww => {
            let [dw, sw, vw] = ww;
            return (0, Yo.jsxs)("span", {
              className: YK()("Baf2RxMostBar", dw, {
                Low: dw === Kw
              }),
              children: [(0, Yo.jsx)("small", {
                children: xw(sw)
              }), (0, Yo.jsx)("i", {
                children: (0, Yo.jsx)("b", {
                  style: {
                    width: 100 * vw / ow + "%"
                  }
                })
              })]
            }, dw)
          }))
        })]
      })
    }

    function ib(ww) {
      var dw;
      let {
        view: xw,
        heat: Kw,
        settle: ow,
        settleLine: vw,
        settleBad: Ow,
        explain: Ww
      } = ww;
      const {
        t: Sw
      } = (0, nK.I)(), {
        status: Cw
      } = xw, Hw = Cw.baf2RxAt.join(","), [bw, mw] = (0, sw.useState)((() => bb(xw.inner)));
      (0, sw.useEffect)((() => {
        mw(bb(xw.inner))
      }), [Hw, xw.inner[1]]);
      const Dw = null !== (dw = xw.plan) && void 0 !== dw ? dw : KW(Cw),
        Yw = xw.plan ? xw.plan.powerPerUnit : Cw.baf2RxStats[8],
        tw = null === Kw ? null : "alarm" === (Mw = dW(Cw)) ? "red" : "hot" === Mw ? "hot" : "warm" === Mw ? "warm" : "cold";
      var Mw;
      const nw = !Cw.baf2RxFormed && function(ww, dw) {
          return 0 !== (ww.baf2RxFlags & dw)
        }(Cw, hw),
        Vw = Cw.baf2RxDamage,
        Iw = Cw.baf2RxDamageTrend;
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2RxCore", null !== tw && void 0 !== tw ? tw : "plan"),
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Yo.jsx)(fb, {
            inner: xw.inner,
            looks: xw.looks,
            layer: bw,
            setLayer: mw,
            glow: Cw.baf2RxFormed ? Cw.baf2RxThrottle / 100 : 1,
            melted: nw,
            explain: Ww
          }), (0, Yo.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Ww(`${Jb}rxWhy_heat`)
            },
            children: [null !== Kw ? (0, Yo.jsxs)(Yo.Fragment, {
              children: [(0, Yo.jsx)("b", {
                children: Sw(`${Jb}rxHeatPct`, {
                  pct: String(Kw)
                })
              }), (0, Yo.jsx)("span", {
                className: YK()("Baf2RxBand", tw),
                children: Sw(`${Jb}rxBand_${tw}`)
              })]
            }) : (0, Yo.jsx)("b", {
              children: Sw(`${Jb}rxHeat`)
            }), null !== vw && (0, Yo.jsx)("span", {
              className: YK()("Baf2RxSettle", {
                Bad: Ow
              }),
              children: vw
            }), Vw >= 1 && (0, Yo.jsxs)("span", {
              className: YK()("Baf2RxDamage", Iw),
              children: [Sw(`${Jb}rxDamageLine`, {
                pct: String(Vw)
              }), " \xb7 ", Sw(`${Jb}rxDamage_${Iw}`), (0, Yo.jsx)("i", {
                children: (0, Yo.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Vw)}%`
                  }
                })
              })]
            })]
          }), (0, Yo.jsx)(AH, {
            max: xW,
            bands: pb,
            ticks: Tb,
            now: Kw,
            settle: ow,
            settleTone: Ow ? "bad" : null,
            onExplain: () => {
              Ww(`${Jb}rxWhy_heat`)
            }
          })]
        }), (0, Yo.jsx)(Ub, {
          stats: Dw,
          t: Sw,
          explain: Ww
        }), Yw > 0 && (0, Yo.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Ww(`${Jb}rxWhy_perPellet`)
          },
          children: Sw(`${Jb}rxPerPellet`, {
            amount: YW(Yw)
          })
        })]
      })
    }

    function ab(ww, dw) {
      var xw;
      if (!ww.baf2RxStore) return {
        note: dw(`${Jb}rxUpTo`, {
          amount: YW(ww.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [sw, Kw] = ww.baf2RxStore, ow = Kw > 0 ? sw / Kw : 0, vw = String(Math.floor(100 * ow)), Ow = null !== (xw = ww.baf2RxStoreNetPerS) && void 0 !== xw ? xw : 0, Ww = function(ww) {
        var dw, xw;
        const [sw, Kw] = null !== (dw = ww.baf2RxStore) && void 0 !== dw ? dw : [0, 0], ow = null !== (xw = ww.baf2RxStoreNetPerS) && void 0 !== xw ? xw : 0;
        return Kw > 0 && sw >= Kw - 1 ? "running" === ww.baf2RxState ? `${gH}rxStoreFull` : `${gH}rxStoreFullOnly` : ow > .05 ? `${gH}rxStoreLine` : ow < -.05 ? "running" === ww.baf2RxState ? `${gH}rxStoreUsesMore` : `${gH}rxStoreDraining` : `${gH}rxStorePct`
      }(ww);
      return {
        note: dw(Ww, Ww === `${Jb}rxStoreLine` ? {
          pct: vw,
          time: mo(dw, (Kw - sw) / Ow)
        } : {
          pct: vw
        }),
        share: ow
      }
    }

    function Ab(ww) {
      let {
        view: dw,
        explain: xw,
        preview: sw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), {
        status: ow
      } = dw, vw = hO(uO(...dw.dims)), Ow = vb(ow), Ww = Math.min(Math.round(ow.baf2RxFuel), vw.fuel), Sw = "running" === ow.baf2RxState, Cw = Sw ? Ob(ow.baf2RxOut, ow.baf2RxMaxNow) : 0, Hw = function(ww, dw, xw) {
        const sw = sb(ww),
          Kw = "cryo" === sw.eb,
          ow = xw ? xw.coolantSecs : sw.pct >= 100 && ww.baf2RxOut >= 1 ? ob(ww, ww.baf2RxThrottle).coolantSecs : null;
        let vw, Ow = !1;
        if (sw.pct < 100) {
          const xw = 1 === sw.makersShort,
            ow = !Kw && ww.baf2RxCryoOpen ? "OrCryo" : "";
          vw = sw.makersShort > 0 ? dw(Kw ? `${Jb}rxCryoAddMixer${xw?"":"s"}` : `${Jb}rxWaterAddCondenser${xw?"":"s"}${ow}`, {
            count: String(sw.makersShort)
          }) : dw(`${Jb}rxWaterNeeds`, {
            rate: XH(sw.needPerS)
          })
        } else if (null !== ow) vw = dw(`${Jb}rxWaterRunsOut`, {
          time: mo(dw, ow)
        });
        else if (sw.waterBeside > 0) vw = dw(`${Jb}rxCryoPlusWater`, {
          rate: XH(sw.waterBeside)
        });
        else {
          const ww = function(ww) {
            return ww.inPerS <= 0 ? "rxWaterNoSupply" : ww.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(sw);
          Ow = "rxWaterNoSupply" === ww, vw = dw(`${Jb}${ww}`, {
            amount: YW(sw.stored)
          })
        }
        return {
          kind: Kw ? "Cryo" : "Water",
          label: dw(Kw ? `${Jb}rxCryo` : `${Jb}rxWater`),
          number: `${XH(sw.usePerS)}/s`,
          preview: xw ? `${XH(xw.coolPerS)}/s` : null,
          note: vw,
          tone: "noWater" === ww.baf2RxState ? "danger" : Ow ? "warn" : (Ww = sw.pct, Sw = ow, Ww < 100 ? "danger" : null === Sw ? null : Sw < 300 ? "danger" : "warn"),
          share: sw.pct / 100,
          why: Kw ? `${Jb}rxWhy_cryo` : `${Jb}rxWhy_water`,
          short: sw.pct < 100
        };
        var Ww, Sw
      }(ow, Kw, sw), bw = SW(ow, vw.waste, Ow), mw = ab(ow, Kw), Dw = ob(ow, ow.baf2RxTarget), Yw = Sw && Math.abs(Dw.settle - ow.baf2RxHeat) >= 3, tw = sw ? sw.pelletsPerMin / 60 : null;
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Yo.jsx)(iH, {
            kind: "Fuel",
            label: Kw(`${Jb}rxFuel`),
            number: String(Ww),
            preview: null !== tw && tw > 0 && ow.baf2RxFuel > 0 ? mo(Kw, ow.baf2RxFuel / tw) : null,
            note: ow.baf2RxFuel <= 0 ? Kw(`${Jb}rxFuelEmpty`) : Ow > 0 ? Kw(`${Jb}rxFuelLeft`, {
              time: mo(Kw, ow.baf2RxFuel / Ow)
            }) : Kw(1 === Ww ? `${Jb}rxFuelPellet` : `${Jb}rxFuelPellets`),
            tone: "noFuel" === ow.baf2RxState ? "danger" : ow.baf2RxFuel < 2 ? "warn" : null,
            share: ow.baf2RxFuel / vw.fuel,
            onExplain: () => {
              xw(`${Jb}rxWhy_fuel`)
            }
          }), (0, Yo.jsx)(iH, {
            kind: Hw.kind,
            label: Hw.label,
            number: Hw.number,
            preview: Hw.preview,
            note: Hw.note,
            tone: Hw.tone,
            share: Hw.share,
            onExplain: () => {
              xw(Hw.why)
            }
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Yo.jsx)(aH, {
            kind: "Fuel",
            step: Cw,
            short: "noFuel" === ow.baf2RxState
          }), (0, Yo.jsx)(aH, {
            kind: Hw.kind,
            step: Cw,
            short: Hw.short || "noWater" === ow.baf2RxState
          })]
        }), (0, Yo.jsx)(ib, {
          view: dw,
          heat: ow.baf2RxHeat,
          settle: Math.min(xW, Dw.settle),
          settleLine: Yw ? Kw(`${Jb}rxHeatSettles`, {
            pct: String(Math.round(Dw.settle)),
            time: mo(Kw, Dw.settleS)
          }) : null,
          settleBad: Dw.settle > 100,
          explain: xw
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Yo.jsx)(aH, {
            kind: "Power",
            step: Cw
          }), (0, Yo.jsx)(aH, {
            kind: "Waste",
            step: Sw && ow.baf2RxFuel - ow.baf2RxPu > 0 ? Cw : 0,
            short: bw.full
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Yo.jsx)(iH, {
            kind: "Power",
            label: Kw(`${Jb}rxPowerOut`),
            number: `\u26a1 ${YW(ow.baf2RxOut)}/s`,
            preview: sw ? YW(sw.out) : null,
            note: mw.note,
            share: mw.share,
            onExplain: () => {
              xw(`${Jb}rxWhy_power`)
            }
          }), (0, Yo.jsx)(iH, {
            kind: "Waste",
            label: Kw(`${Jb}rxWaste`),
            number: `${Math.floor(ow.baf2RxWaste)}/${vw.waste}`,
            note: bw.full ? Kw(`${Jb}rxWasteFull`) : null !== bw.fullInS ? Kw(`${Jb}rxWasteFullIn`, {
              time: mo(Kw, bw.fullInS)
            }) : Kw(`${Jb}rxWasteSpent`),
            tone: "wasteFull" === ow.baf2RxState ? "danger" : bw.full ? "warn" : null,
            share: ow.baf2RxWaste / vw.waste,
            onExplain: () => {
              xw(`${Jb}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function jb(ww) {
      let {
        view: dw,
        explain: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = dw.plan;
      if (!Kw) return null;
      const ow = Kw.fuelHeat <= 0 ? null : Kw.cooling > 0 ? Math.min(xW, 100 * Kw.fuelHeat / Kw.cooling) : xW,
        vw = sw(`${Jb}rxPlanAtFull`);
      return (0, Yo.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Yo.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Yo.jsx)(iH, {
            kind: "Fuel",
            label: sw(`${Jb}rxFuel`),
            number: sw(`${Jb}rxPlanPerMin`, {
              amount: tW(Kw.pelletsPerMin)
            }),
            note: sw(`${Jb}rxPlanPellets`),
            onExplain: () => {
              xw(`${Jb}rxWhy_fuel`)
            }
          }), (0, Yo.jsx)(iH, {
            kind: "Water",
            label: sw(`${Jb}rxWater`),
            number: `${XH(Kw.waterPerS)}/s`,
            note: dw.status.baf2RxCryoOpen && Kw.waterPerS > 0 ? sw(`${Jb}rxPlanOrCryo`, {
              rate: XH(LO(Kw, vd.i) * vd.u)
            }) : vw,
            onExplain: () => {
              xw(`${Jb}rxWhy_water`)
            }
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Yo.jsx)(aH, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Yo.jsx)(aH, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Yo.jsx)(ib, {
          view: dw,
          heat: null,
          settle: ow,
          settleLine: null === ow ? null : sw(`${Jb}rxPlanHeat`, {
            pct: String(Math.round(ow))
          }),
          settleBad: null !== ow && ow > 100,
          explain: xw
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Yo.jsx)(aH, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Yo.jsx)(aH, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Yo.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Yo.jsx)(iH, {
            kind: "Power",
            label: sw(`${Jb}rxPowerOut`),
            number: `\u26a1 ${YW(Kw.max)}/s`,
            note: vw,
            onExplain: () => {
              xw(`${Jb}rxWhy_power`)
            }
          }), (0, Yo.jsx)(iH, {
            kind: "Waste",
            label: sw(`${Jb}rxWaste`),
            number: sw(`${Jb}rxPlanPerMin`, {
              amount: tW(Kw.pelletsPerMin)
            }),
            note: sw(`${Jb}rxWasteSpent`),
            onExplain: () => {
              xw(`${Jb}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const hb = "buildAFactory2Game:";

    function qb(ww, dw) {
      return 0 !== (ww.baf2RxFlags & dw)
    }

    function ub(ww) {
      var dw, xw;
      let {
        store: Kw,
        close: ow
      } = ww;
      const {
        t: vw
      } = (0, nK.I)(), Ow = GH(Kw), {
        explained: Ww,
        hinting: Sw,
        explain: Cw,
        explainOnce: Hw
      } = jH("baf2RxExplained"), bw = (0, sw.useCallback)(((ww, dw) => {
        Cw(vw(ww, dw))
      }), [Cw, vw]), mw = (0, sw.useCallback)(((ww, dw) => {
        Hw(ww, vw(ww, dw))
      }), [Hw, vw]), [Dw, Yw] = (0, sw.useState)(!1), [tw, Mw] = (0, sw.useState)(!1), nw = null === Ow || void 0 === Ow ? void 0 : Ow.status, Vw = null === nw || void 0 === nw ? void 0 : nw.baf2RxAt.join(","), Iw = !0 === (null === nw || void 0 === nw ? void 0 : nw.baf2RxFormed);
      (0, sw.useEffect)((() => {
        Mw(!1), Yw(!1)
      }), [Vw, Iw]), (0, sw.useEffect)((() => () => {
        Kw.closed()
      }), [Kw]);
      const Nw = void 0 !== nw && qb(nw, rw),
        Pw = nw ? Iw ? dW(nw) : null !== Ow && void 0 !== Ow && Ow.plan ? function(ww, dw) {
          if (ww <= 0) return "off";
          if (dw <= 0) return "alarm";
          const xw = 100 * ww / dw;
          return xw < 50 ? "calm" : xw < FO ? "warm" : xw <= 100 ? "hot" : "alarm"
        }(Ow.plan.fuelHeat, Ow.plan.cooling) : "off" : "off",
        yw = nw ? sW(nw) : null,
        Ew = Ow ? Iw ? Cb(Ow.status) : function(ww) {
          var dw, xw;
          const {
            status: sw
          } = ww;
          return Hb({
            left: sw.baf2RxNeed.reduce(((ww, dw) => {
              let [, xw] = dw;
              return ww + xw
            }), 0),
            bad: sw.baf2RxBad,
            rods: null !== (dw = null === (xw = ww.plan) || void 0 === xw ? void 0 : xw.rods) && void 0 !== dw ? dw : 0,
            canFill: qb(sw, qw),
            melted: qb(sw, hw),
            idle: ww.looks.reduce(((ww, dw) => ww + (dw === RO ? 1 : 0)), 0)
          })
        }(Ow) : null,
        fw = Sw && null !== Ew && ("ok" === Ew.tone || "info" === Ew.tone),
        Jw = nw ? function(ww) {
          const dw = 0 !== (ww.baf2RxFlags & Aw),
            xw = ww.baf2RxHeat < aO;
          return 0 !== (ww.baf2RxFlags & hw) || xw && (dw || !ww.baf2RxFormed) ? null : ww.baf2RxFormed && !dw ? {
            key: `${wW}rxApartScram`,
            params: {}
          } : {
            key: `${wW}rxApartCooling`,
            params: {
              pct: String(aO)
            }
          }
        }(nw) : null,
        [pw, Tw, Uw] = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.dims) && void 0 !== dw ? dw : [0, 0, 0],
        iw = `${pw}\xd7${Tw}\xd7${Uw}`;
      return (0, Yo.jsx)(bv.d, {
        close: ow,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Yo.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Yo.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Yo.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Yo.jsx)(ZH, {
                mood: Pw
              }), (0, Yo.jsxs)("div", {
                children: [(0, Yo.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: vw(`${hb}rxTitle`)
                }), Ow && (0, Yo.jsxs)("p", {
                  className: YK()("Baf2RxSubtitle", Iw && (null === yw || void 0 === yw ? void 0 : yw.tone)),
                  children: [Iw && !Nw ? (0, Yo.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": vw(`${hb}rxChangeSize`),
                    onClick: () => {
                      if (!nw) return;
                      const ww = qb(nw, Aw);
                      var dw;
                      (dw = {
                        scram: ww,
                        heat: nw.baf2RxHeat
                      }).scram && dw.heat < aO ? Yw(!0) : bw(ww ? `${hb}rxResizeCooling` : `${hb}rxResizeHot`, {
                        pct: String(aO)
                      })
                    },
                    children: [iw, " \u270e"]
                  }) : iw, " \xb7 ", vw(Iw ? null !== (xw = null === yw || void 0 === yw ? void 0 : yw.label) && void 0 !== xw ? xw : `${hb}rxState_running` : `${hb}rxSubPlanShort`)]
                })]
              })]
            }), (0, Yo.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ow && !Nw && (0, Yo.jsx)(FH, {
                kind: "reactor",
                busy: Ow.busy.has("apart"),
                whyNot: Jw ? () => {
                  bw(Jw.key, Jw.params)
                } : null,
                apart: () => {
                  Kw.tap("apart", (() => {
                    Kw.send("apart")
                  }))
                }
              }), (0, Yo.jsx)(mv.i, {
                onClick: ow
              })]
            })]
          }), Ow && Ew && (0, Yo.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Iw ? (0, Yo.jsx)(Ab, {
              view: Ow,
              explain: bw,
              preview: Kb(Ow.status)
            }) : (0, Yo.jsx)(jb, {
              view: Ow,
              explain: bw
            }), (0, Yo.jsx)(hH, {
              text: fw ? `${Wb(vw,Ew)} ${vw(`${hb}rxTapHint`)}` : Wb(vw, Ew),
              tone: Ew.tone,
              explained: Ww
            }), Nw ? (0, Yo.jsxs)(Yo.Fragment, {
              children: [(0, Yo.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: vw(`${hb}rxNotYours`)
              }), (0, Yo.jsx)(QH, {
                status: Ow.status,
                store: Kw,
                readOnly: !0
              })]
            }) : Iw && !tw ? (0, Yo.jsxs)(Yo.Fragment, {
              children: [(0, Yo.jsx)(Mb, {
                view: Ow,
                store: Kw,
                explain: bw,
                explainOnce: mw
              }), void 0 !== Ow.status.baf2RxLayout && rH(Ow.status) && (0, Yo.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Yo.jsx)(QH, {
                  status: Ow.status,
                  store: Kw,
                  readOnly: !1,
                  bare: !0
                }), (0, Yo.jsx)(kH, {
                  status: Ow.status,
                  store: Kw,
                  busy: Ow.busy.has("fill")
                })]
              })]
            }) : (0, Yo.jsxs)(Yo.Fragment, {
              children: [(0, Yo.jsx)(nb, {
                view: Ow,
                store: Kw,
                keepSize: Iw ? () => {
                  Mw(!1)
                } : void 0
              }), vW(Ow.dims, Ow.status.baf2RxDims) && (0, Yo.jsx)(Vb, {
                need: Ow.status.baf2RxNeed,
                explain: bw
              }), (0, Yo.jsx)(QH, {
                status: Ow.status,
                store: Kw,
                readOnly: !1
              })]
            }), Dw && (0, Yo.jsx)(eH, {
              id: "baf2ResizeTitle",
              title: `${hb}rxResizeConfirmTitle`,
              body: `${hb}rxResizeConfirmBody`,
              yes: `${hb}rxChangeSize`,
              cancel: () => {
                Yw(!1)
              },
              confirm: () => {
                Yw(!1), Mw(!0)
              }
            })]
          })]
        })
      })
    }
    class rb {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ww) {
        this.view = ww;
        for (const dw of this.listeners) dw()
      }
      get() {
        return this.view
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function lb(ww) {
      let {
        requests: dw,
        store: xw,
        power: Kw,
        water: ow,
        reactor: vw,
        battery: Ow,
        collider: Ww,
        terminal: Sw,
        quests: Cw,
        tutorial: Hw,
        close: bw,
        leave: mw,
        askIslands: Dw,
        showCore: Yw,
        openSocial: tw
      } = ww;
      const {
        userContext: Mw
      } = (0, nO.b)(), nw = MO.featureFlags.useSocialFeatures && Mw.isLoggedIn(), [Vw, Iw] = (0, sw.useState)((() => xw.get()));
      (0, sw.useEffect)((() => xw.subscribe((() => {
        Iw(xw.get())
      }))), [xw]);
      const Nw = "islands" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) ? Vw.backToCore : void 0;
      return (0, Yo.jsxs)(dO, {
        requests: dw,
        children: ["core" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(LC, {
          view: Vw.core,
          close: bw,
          askIslands: Dw
        }), "dropMap" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(xH, {
          message: Vw.dropMap,
          quests: Cw,
          close: bw,
          leave: mw
        }), "islands" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(nH, {
          message: Vw.islands,
          arrivedAtMs: Vw.arrivedAtMs,
          close: Nw ? () => {
            Yw(Nw)
          } : bw,
          leave: mw,
          openSocial: nw ? tw : null
        }), "quests" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(tC, {
          store: Cw,
          tutorial: Hw,
          close: bw
        }), "transfer" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(uS, {
          message: Vw.transfer,
          arrivedAtMs: Vw.arrivedAtMs,
          close: bw,
          leave: mw
        }), "power" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(Iv, {
          store: Kw,
          close: bw
        }), "water" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(wO, {
          store: ow,
          close: bw
        }), "reactor" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(ub, {
          store: vw,
          close: bw
        }), "battery" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(Nb, {
          store: Ow,
          close: bw
        }), "collider" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(wS, {
          store: Ww,
          close: bw
        }), "terminal" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (0, Yo.jsx)(UH, {
          store: Sw,
          close: bw,
          send: ww => {
            dw.send(Od, ww)
          }
        })]
      })
    }
    var kb = xw(65793);

    function Qb(ww, dw) {
      return ww.distSq - dw.distSq
    }
    class Rb {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ww, dw, xw, sw) {
        let Kw = this.pool[this.list.length];
        Kw || (Kw = {
          x: 0,
          y: 0,
          distSq: 0,
          element: dw,
          liftRem: xw,
          dot: sw
        }, this.pool.push(Kw)), Kw.x = ww.x, Kw.y = ww.y, Kw.distSq = ww.distSq, Kw.element = dw, Kw.liftRem = xw, Kw.dot = sw, this.list.push(Kw)
      }
    }
    class zb {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ww, this.sizes = new WeakMap, this.observer = new ResizeObserver((ww => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const dw of ww) {
            const ww = dw.borderBoxSize[0];
            "dot" !== dw.target.dataset.crowded && 0 !== ww.inlineSize && 0 !== ww.blockSize && this.sizes.set(dw.target, {
              width: ww.inlineSize,
              height: ww.blockSize
            })
          }
        })), this.remPx = 16, this.Vb = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mV = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mV)
      }
      observe(ww) {
        this.observer.observe(ww)
      }
      unobserve(ww) {
        this.observer.unobserve(ww)
      }
      run(ww) {
        const dw = ww.list;
        dw.sort(Qb);
        const xw = this.pxPerVw,
          sw = this.pxPerVh;
        this.Vb.length = 0, this.hud && this.Vb.push(...this.hud.boxes(performance.now()));
        for (const ow of dw) {
          var Kw;
          const ww = this.sizes.get(ow.element);
          let dw = "no";
          if (ww && ww.width > 0) {
            const Kw = ow.x * xw,
              vw = ow.y * sw - ow.liftRem * this.remPx;
            this.fit(Kw, vw, ww.width, ww.height) || (dw = ow.dot && this.fit(Kw, vw, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Kw = ow.element.dataset.crowded) && void 0 !== Kw ? Kw : "no") !== dw && ("no" === dw ? delete ow.element.dataset.crowded : ow.element.dataset.crowded = dw), "hidden" !== dw && (0, kb.c)(ow.element, ow.x, ow.y)
        }
        dw.length = 0
      }
      fit(ww, dw, xw, sw) {
        const Kw = ww - xw / 2,
          ow = ww + xw / 2,
          vw = dw - sw,
          Ow = this.Vb;
        for (let Ww = 0; Ww < Ow.length; Ww += 4)
          if (Kw < Ow[Ww + 1] - 2 && ow > Ow[Ww] + 2 && vw < Ow[Ww + 3] - 2 && dw > Ow[Ww + 2] + 2) return !1;
        return Ow.push(Kw, ow, vw, dw), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mV)
      }
    }
    const eb = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class Gb {
      constructor() {
        this.cards = eb.map((ww => document.getElementsByClassName(ww))), this.watched = eb.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ww) {
        ww - this.refreshedAt > 1e3 && (this.refreshedAt = ww, this.stale = !0);
        for (let xw = 0; xw < this.cards.length; xw++) {
          var dw;
          const ww = null !== (dw = this.cards[xw][0]) && void 0 !== dw ? dw : null;
          ww !== this.watched[xw] && this.watch(xw, ww)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ww = 0; ww < this.watched.length; ww++) this.watch(ww, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ww = this.list;
        ww.length = 0;
        for (const dw of this.watched) {
          if (!dw || dw.closest(".NoRoom")) continue;
          const xw = dw.getBoundingClientRect();
          let sw = xw.top,
            Kw = xw.bottom;
          if (dw === this.watched[0] && this.hud) {
            const ww = this.hud.getBoundingClientRect();
            sw = Math.max(sw, ww.top), Kw = Math.min(Kw, ww.bottom)
          }
          xw.width > 0 && Kw > sw && ww.push(xw.left, xw.right, sw, Kw)
        }
      }
      watch(ww, dw) {
        const xw = this.watched[ww];
        var sw, Kw;
        (xw && this.sizes.unobserve(xw), this.watched[ww] = dw, this.stale = !0, dw && this.sizes.observe(dw), 0 === ww) && (null === (sw = this.hud) || void 0 === sw || sw.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.closest(".Baf2QuestHud")) && void 0 !== Kw ? Kw : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Fb = xw(65799);
    class Zb {
      constructor(ww) {
        this.onElement = ww, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ww) {
        const dw = [];
        for (let xw = 0; xw + 4 < ww.length; xw += 5) {
          const sw = [ww[xw], ww[xw + 1], ww[xw + 2]];
          dw.push({
            key: sw.join(","),
            pos: sw,
            status: Bs[ww[xw + 3]],
            kind: Md[ww[xw + 4]]
          })
        }
        this.markers = dw, this.keys = new Set(dw.map((ww => {
          let {
            key: dw
          } = ww;
          return dw
        }))), this.notify()
      }
      covers(ww) {
        return this.keys.has(ww)
      }
      get() {
        return this.markers
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      bind(ww) {
        let dw = this.refs.get(ww);
        return dw || (dw = dw => {
          const xw = this.elements.get(ww);
          var sw, Kw;
          xw && (null === (sw = this.onElement) || void 0 === sw || sw.call(this, xw, !1));
          dw ? (this.elements.set(ww, dw), null === (Kw = this.onElement) || void 0 === Kw || Kw.call(this, dw, !0)) : (this.elements.delete(ww), this.refs.delete(ww))
        }, this.refs.set(ww, dw)), dw
      }
      onAfterRender(ww, dw, xw) {
        for (const sw of this.markers) {
          const Kw = this.elements.get(sw.key);
          if (!Kw) continue;
          const ow = (0, Fb.e)(Kw, ww, dw, sw.pos, 1.05, 24);
          ow && xw.add(ow, Kw, .45, !0)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }
    const Xb = {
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
    const Bb = (0, sw.memo)((function(ww) {
        let {
          status: dw,
          kind: xw,
          bindRef: sw
        } = ww;
        const {
          t: Kw
        } = (0, nK.I)(), ow = function(ww, dw) {
          var xw;
          if ("noFuel" === ww) {
            var sw, Kw;
            const ww = null === (sw = yd[dw]) || void 0 === sw || null === (Kw = sw.fuels) || void 0 === Kw ? void 0 : Kw.find((ww => Xd.includes(ww)));
            return null !== ww && void 0 !== ww ? ww : Xb.noFuel
          }
          return void 0 !== (null === (xw = yd[dw]) || void 0 === xw ? void 0 : xw.cryoMade) ? "noOutlet" === ww ? "Fluid Pipe" : "noInput" === ww ? "Biomass" : Xb[ww] : Xb[ww]
        }(dw, xw);
        return (0, Yo.jsxs)("div", {
          className: YK()("Baf2StallMarker", dw),
          ref: sw,
          hidden: !0,
          children: [ow && (0, Yo.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Yo.jsx)(IK.e, {
              itemName: ow,
              amount: 0
            })
          }), (0, Yo.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === dw ? "?" : "!"
          }), (0, Yo.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Kw(`buildAFactory2Game:stallTag_${dw}`)
          })]
        })
      })),
      Lb = (0, sw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const [xw, Kw] = (0, sw.useState)((() => dw.get()));
        return (0, sw.useEffect)((() => (Kw(dw.get()), dw.subscribe((() => {
          Kw(dw.get())
        })))), [dw]), (0, Yo.jsx)("div", {
          className: "Baf2StallMarkers",
          children: xw.map((ww => (0, Yo.jsx)(Bb, {
            status: ww.status,
            kind: ww.kind,
            bindRef: dw.bind(ww.key)
          }, ww.key)))
        })
      })),
      gb = Wx.m + 150;
    class wm {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ww, dw) {
        const xw = dw - ww;
        null === this.offset || xw < this.offset ? this.offset = xw : this.offset = Math.min(xw, this.offset + .02 * (dw - this.sampledAt)), this.sampledAt = dw
      }
      toLocal(ww) {
        var dw;
        return ww + (null !== (dw = this.offset) && void 0 !== dw ? dw : 0) + gb
      }
    }
    var dm = xw(65805);
    const xm = 15 * Math.PI / 180,
      sm = Math.SQRT2,
      Km = [4, 2];

    function om(ww, dw) {
      const xw = [1 / 0, 1 / 0, 1 / 0],
        sw = [-1 / 0, -1 / 0, -1 / 0];
      for (const Ww of ww)
        for (let ww = 0; ww < 3; ww++) xw[ww] = Math.min(xw[ww], Ww[ww]), sw[ww] = Math.max(sw[ww], Ww[ww]);
      const Kw = (xw[0] + sw[0]) / 2,
        ow = (xw[1] + sw[1]) / 2,
        vw = (xw[2] + sw[2]) / 2;
      let Ow = 0;
      for (const Ww of ww) Ow = Math.max(Ow, Math.hypot(Ww[0] - Kw, Ww[1] - ow, Ww[2] - vw));
      return {
        x: Kw,
        y: ow,
        z: vw,
        r: Ow + dw
      }
    }

    function Om(ww, dw, xw) {
      const sw = dw.x - ww.x,
        Kw = dw.y - ww.y,
        ow = dw.z - ww.z,
        vw = Math.sqrt(sw * sw + Kw * Kw + ow * ow);
      if (vw <= dw.r + 8) return 1;
      const Ow = dw.r / vw,
        Ww = Math.sqrt(1 - Ow * Ow),
        Sw = Ww < -ww.cosHalf,
        Cw = (sw * ww.dx + Kw * ww.dy + ow * ww.dz) / vw;
      if (!Sw && Cw < ww.cosHalf * Ww - ww.sinHalf * Ow) return 0;
      const Hw = xw * sm * ww.frameMs * ww.pxPerBlock / (vw - dw.r);
      for (let bw = 0; bw < Km.length; bw++)
        if (Hw * Km[bw] <= 1) return Km[bw];
      return 1
    }

    function Wm(ww, dw) {
      return {
        name: ww,
        at: dw,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Sm = [0, 0, 0];

    function Cm(ww, dw, xw) {
      let [, sw, Kw, ow, vw, Ow] = dw;
      const Ww = Wx.h * (null !== vw && void 0 !== vw ? vw : 1),
        Sw = [];
      for (let mw = 0; mw < sw.length; mw += 3) Sw.push([sw[mw] + .5, sw[mw + 1] + .65, sw[mw + 2] + .5]);
      const Cw = [];
      for (let mw = 0; mw < Sw.length - 1; mw++) {
        const [ww, dw] = [Sw[mw], Sw[mw + 1]];
        Cw.push([(ww[0] + dw[0]) / 2, (ww[1] + dw[1]) / 2, (ww[2] + dw[2]) / 2])
      }
      const Hw = Sw.slice(1, -1),
        bw = new Uint8Array(Hw.length);
      for (const mw of null !== Ow && void 0 !== Ow ? Ow : []) bw[mw >> 1] |= 1 & mw ? 2 : 1;
      return {
        island: ww,
        length: Hw.length,
        loop: ow,
        cellsPerMs: Ww,
        edges: Cw,
        Cp: Hw,
        bounds: om([...Cw, ...Hw], .3),
        changed: !0,
        culled: !1,
        hide: bw,
        items: Kw.map((ww => {
          let [dw, sw] = ww;
          return Wm(dw, (0, Wx.H)(dw, sw, xw, Ww).at)
        }))
      }
    }

    function Hm(ww, dw) {
      const {
        items: xw
      } = ww;
      if (0 === xw.length) return;
      const sw = ww.length / ww.cellsPerMs,
        Kw = Math.floor((dw - xw[0].at) / sw) - 1;
      if (Kw > 0)
        for (const ow of xw) ow.at += Kw * sw
    }

    function bm(ww, dw) {
      const xw = Math.min(Math.floor(dw), ww.length - 1),
        sw = ww.hide[xw];
      return 0 !== sw && 0 !== (sw & (dw - xw < .5 ? 1 : 2))
    }

    function mm(ww, dw) {
      const xw = Math.min(Math.floor(dw), ww.length - 1),
        sw = dw - xw,
        Kw = sw < .5,
        ow = Kw ? ww.edges[xw] : ww.Cp[xw],
        vw = Kw ? ww.Cp[xw] : ww.edges[xw + 1],
        Ow = Kw ? 2 * sw : 2 * sw - 1;
      Sm[0] = ow[0] + (vw[0] - ow[0]) * Ow, Sm[1] = ow[1] + (vw[1] - ow[1]) * Ow, Sm[2] = ow[2] + (vw[2] - ow[2]) * Ow
    }
    const Dm = Math.PI / 4;
    class Ym {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new wm, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
      onLines(ww) {
        const dw = performance.now();
        this.clock.sample(ww.baf2BeltLinesAt, dw), this.queue(ww.baf2BeltLinesAt, ww, 0, null, null, 0), this.applyDue(dw)
      }
      onMoves(ww) {
        const dw = performance.now(),
          xw = ww.baf2BeltMovesAt;
        this.clock.sample(xw, dw);
        for (const [sw, Kw, ow, vw] of ww.baf2BeltMoveList) null === Kw ? this.queue(xw - ow, null, sw, null, null, null !== vw && void 0 !== vw ? vw : 0) : this.queue(xw - ow, null, sw, Kw, null !== vw && void 0 !== vw ? vw : null, 0);
        this.applyDue(dw)
      }
      start(ww) {
        this.pool = new dm.d(ww, {
          scale: .3,
          yaw: Dm
        }, 64), this.mV(), window.addEventListener("resize", this.mV)
      }
      onAfterRender(ww) {
        const {
          pool: dw
        } = this;
        if (!dw) return;
        const xw = performance.now(),
          sw = xw - this.lastRenderAt;
        this.lastRenderAt = xw, sw < 100 && (this.frameMs += .1 * (sw - this.frameMs));
        const Kw = xw + this.frameMs;
        this.applyDue(Kw);
        const ow = ww.cameraPosition,
          vw = dw.follow(ow);
        this.setView(ww, ow);
        const Ow = this.frame++;
        for (let Ww = 0; Ww < this.shown.length; Ww++) {
          const ww = this.shown[Ww],
            xw = Om(this.view, ww.bounds, ww.cellsPerMs),
            sw = ww.culled && 0 !== xw;
          if (ww.culled = 0 === xw, !vw && !ww.changed && !sw && (0 === xw || (Ow + Ww) % xw !== 0)) continue;
          ww.changed = !1, ww.loop && (Hm(ww, Kw), (0, Wx.B)(ww.items, ww.length, Kw, ww.cellsPerMs));
          let ow = ww.length;
          for (let Ow = 0; Ow < ww.items.length; Ow++) {
            const xw = ww.items[Ow],
              sw = (0, Wx.J)(xw.at, ow, Kw, ww.cellsPerMs);
            if (ow = sw - Wx.s, bm(ww, sw)) {
              null === xw.kind || xw.hidden || (xw.kind.hide(xw.slot), xw.hidden = !0);
              continue
            }
            let Ww = xw.kind;
            if (null === Ww) {
              if (Ww = dw.kindOf(xw.name), null === Ww) continue;
              xw.kind = Ww, xw.slot = Ww.take(), xw.hidden = !0, xw.drawn = NaN
            } else if (sw === xw.drawn && !xw.hidden && !vw) continue;
            mm(ww, sw), Ww.write(xw.slot, Sm[0], Sm[1], Sm[2]), xw.hidden = !1, xw.drawn = sw
          }
        }
        dw.commit()
      }
      dispose() {
        var ww;
        window.removeEventListener("resize", this.mV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ww = this.pool) || void 0 === ww || ww.dispose(), this.pool = null
      }
      setView(ww, dw) {
        const {
          cameraDir: xw,
          lastDir: sw
        } = this, Kw = ww.cameraDirection;
        for (let Cw = 0; Cw < 3; Cw++) sw[Cw] = xw[Cw], xw[Cw] = Kw[Cw];
        const ow = xw[0] * sw[0] + xw[1] * sw[1] + xw[2] * sw[2],
          vw = Number.isNaN(ow) ? 0 : Math.acos(Math.min(1, Math.max(-1, ow))),
          {
            width: Ow,
            height: Ww
          } = this,
          Sw = ww.tanHalfFovX;
        ! function(ww, dw, xw, sw, Kw, ow, vw) {
          let Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ww.x = dw[0], ww.y = dw[1], ww.z = dw[2], ww.dx = xw[0], ww.dy = xw[1], ww.dz = xw[2];
          const Ww = Math.min(Math.PI, Math.atan(Math.sqrt(sw * sw + Kw * Kw)) + xm + Ow);
          ww.cosHalf = Math.cos(Ww), ww.sinHalf = Math.sin(Ww), ww.pxPerBlock = ow / (2 * Kw), ww.frameMs = vw
        }(this.view, dw, xw, Sw, Sw * Ww / Ow, Ww * window.devicePixelRatio, this.frameMs, vw)
      }
      queue(ww, dw, xw, sw, Kw, ow) {
        const vw = Math.max(this.clock.toLocal(ww), this.lastPendingAt);
        this.lastPendingAt = vw, this.pending.push({
          at: vw,
          lines: dw,
          line: xw,
          name: sw,
          pos: Kw,
          idx: ow
        })
      }
      applyDue(ww) {
        const {
          pending: dw
        } = this;
        for (; this.pendingHead < dw.length && dw[this.pendingHead].at <= ww;) {
          const ww = dw[this.pendingHead++];
          if (ww.lines) this.applyLines(ww.lines, ww.at), ww.lines = null;
          else {
            const dw = this.lines.get(ww.line);
            dw && this.applyMove(dw, ww, ww.at)
          }
        }
        this.pendingHead === dw.length ? (dw.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > dw.length && (dw.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ww, dw) {
        this.clearIsland(ww.baf2BeltIsland);
        for (const xw of ww.baf2BeltLineList) this.lines.set(xw[0], Cm(ww.baf2BeltIsland, xw, dw));
        this.shown = [...this.lines.values()]
      }
      applyMove(ww, dw, xw) {
        let {
          name: sw,
          pos: Kw,
          idx: ow
        } = dw;
        ww.changed = !0, ww.loop && (Hm(ww, xw), (0, Wx.B)(ww.items, ww.length, xw, ww.cellsPerMs)), null !== sw && null !== Kw ? (0, Wx.F)(ww.items, ww.length, Wm(sw, xw), Kw, xw, ww.cellsPerMs) : null !== sw ? ww.items.push(Wm(sw, xw)) : ww.items.length > ow && this.release((0, Wx.N)(ww.items, ww.length, xw, ww.cellsPerMs, ow))
      }
      clearIsland(ww) {
        for (const [dw, xw] of this.lines)
          if (xw.island === ww) {
            for (const ww of xw.items) this.release(ww);
            this.lines.delete(dw)
          }
      }
      release(ww) {
        null !== ww.kind && (ww.kind.release(ww.slot), ww.kind = null, ww.slot = -1, ww.hidden = !0, ww.drawn = NaN)
      }
    }
    var tm = xw(42888),
      cm = xw(65810);

    function Mm(ww) {
      let {
        depth: dw,
        store: xw,
        t: Kw
      } = ww;
      const ow = function(ww) {
        const [dw, xw] = (0, sw.useState)(ww.lastPlayerY());
        return (0, rS.h)(TK, xw), (0, sw.useEffect)((() => {
          xw(ww.lastPlayerY())
        }), [ww]), dw
      }(xw);
      if (null === ow) return null;
      const [vw, Ow] = dw, Ww = ow > vw ? vw : null !== Ow && ow < Ow ? Ow : null, Sw = {
        y: bo(ow),
        target: null === Ww ? "" : bo(Ww)
      };
      return (0, Yo.jsx)("span", {
        className: YK()("Baf2QuestDepth", {
          Reached: null === Ww
        }),
        children: Kw(`${RS}${null===Ww?"questDepthReached":"questDepth"}`, Sw)
      })
    }

    function nm(ww) {
      let {
        also: dw,
        view: xw,
        t: sw
      } = ww;
      return (0, Yo.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Yo.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Yo.jsx)("strong", {
            children: sw(`${RS}questAlsoDownHere`)
          }), (0, Yo.jsx)("span", {
            className: "Baf2QuestChips",
            children: dw.map((ww => {
              let [dw, Kw, ow, vw] = ww;
              return (0, Yo.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": sw(`${RS}questAlsoItem`, {
                  item: eS(sw, xw.itemNames[dw], dw),
                  have: String(Kw),
                  need: String(ow)
                }),
                children: [(0, Yo.jsx)(ZS, {
                  item: dw
                }), (0, Yo.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Kw}/${ow}`
                }), null !== vw && (0, Yo.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: sw(`${RS}questAlsoDepth`, {
                    y: bo(vw)
                  })
                })]
              }, dw)
            }))
          })]
        })]
      })
    }

    function Vm(ww) {
      const dw = ww.firstElementChild,
        xw = dw ? dw.scrollHeight - dw.clientHeight : 0;
      return ww.getBoundingClientRect().height + Math.max(0, xw)
    }

    function Im(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (dw.every((dw => dw.bottom <= ww))) return ww;
      let sw = 0;
      for (const {
          bottom: Kw
        }
        of dw) {
        if (Kw > ww + xw || Kw <= sw) continue;
        dw.some((ww => ww.top < Kw - .5 && ww.bottom > Kw + .5)) || (sw = Kw)
      }
      return sw > 0 ? sw : ww
    }

    function Nm(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      const xw = ww.getBoundingClientRect().top,
        sw = [],
        Kw = document.createTreeWalker(dw, NodeFilter.SHOW_TEXT),
        ow = document.createRange(),
        vw = ww => {
          ww.height > 0 && sw.push({
            top: ww.top - xw,
            bottom: ww.bottom - xw
          })
        };
      for (let Sw = Kw.nextNode(); Sw; Sw = Kw.nextNode()) {
        var Ow, Ww;
        if (null !== (Ow = Sw.textContent) && void 0 !== Ow && Ow.trim() && (null === (Ww = Sw.parentElement) || void 0 === Ww || !Ww.closest(".Baf2QuestStepMark"))) {
          ow.selectNodeContents(Sw);
          for (const ww of ow.getClientRects()) vw(ww)
        }
      }
      for (const Sw of dw.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) vw(Sw.getBoundingClientRect());
      return sw
    }
    var Pm = xw(6990),
      ym = xw(7529);

    function Em(ww) {
      let {
        expanded: dw,
        inventoryOpen: xw,
        children: Kw
      } = ww;
      const ow = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        const ww = ow.current,
          sw = null === ww || void 0 === ww ? void 0 : ww.closest(".RightElements"),
          Kw = null === ww || void 0 === ww ? void 0 : ww.firstElementChild;
        if (!ww || !sw || !Kw) return;
        const vw = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          Ow = `${vw}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, cm.c)(Ow, [sw, Kw], (() => {
          const ow = [...document.querySelectorAll(vw)];
          if (0 === ow.length && !(0, ym.c)()) return;
          const Ow = sw.getBoundingClientRect(),
            Ww = 0 === ow.length ? Ow.top : Math.max(...ow.map((ww => ww.getBoundingClientRect().bottom))),
            Sw = xw ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Sw) {
            const dw = parseFloat(getComputedStyle(Kw).marginLeft) + parseFloat(getComputedStyle(Kw).marginRight),
              xw = Ow.right - Sw.getBoundingClientRect().right - 8 - dw;
            ww.style.setProperty("--baf2-quest-room", `${xw}px`), ww.classList.toggle("NoRoom", xw < 150)
          } else ww.style.removeProperty("--baf2-quest-room"), ww.classList.remove("NoRoom");
          const Cw = Ww - Ow.top + 8,
            Hw = function(ww, dw, xw) {
              const sw = dw.getBoundingClientRect(),
                Kw = ww.getBoundingClientRect(),
                ow = (0, Pm.j)(Kw.left, Kw.right, sw.top + xw);
              if (null !== ow && ow < sw.bottom) return ow - sw.top;
              return sw.height - (parseFloat(getComputedStyle(dw).paddingBottom) || 0)
            }(ww, sw, Cw) - 8,
            bw = window.innerHeight / 2 - Ow.top;
          ww.classList.remove("Tight");
          const mw = Vm(Kw),
            {
              top: Dw,
              maxHeight: Yw
            } = function(ww, dw, xw, sw, Kw) {
              const ow = Math.min(xw, Math.max(0, dw - ww)),
                vw = Kw ? ww : Math.max(ww, Math.min(sw - ow / 2, dw - ow));
              return {
                top: vw,
                maxHeight: Math.max(0, dw - vw)
              }
            }(Cw, Hw, mw, bw, (0, Do.b)());
          let tw = Yw;
          if (!dw && mw > Yw) {
            tw = mw <= Yw + 8 ? mw : Im(Yw, Nm(Kw), 8);
            const dw = Kw.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (dw && Nm(Kw, dw).some((ww => ww.bottom > tw))) {
              ww.classList.add("Tight");
              const dw = Vm(Kw);
              tw = dw <= Yw + 8 ? dw : Im(Yw, Nm(Kw), 8)
            }
          }
          ww.style.top = `${Dw}px`, ww.style.maxHeight = `${tw}px`
        }))
      }), [xw, dw]), (0, Yo.jsx)("div", {
        ref: ow,
        className: YK()("Baf2QuestHud", {
          Expanded: dw
        }),
        children: Kw
      })
    }

    function fm(ww) {
      let {
        amount: dw,
        t: xw
      } = ww;
      return (0, Yo.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Yo.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Yo.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: xw(`${RS}questStepsDone`, {
            amount: String(dw)
          })
        })]
      })
    }

    function Jm(ww) {
      let {
        pulse: dw
      } = ww;
      return 0 === dw ? null : (0, Yo.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, dw)
    }

    function pm(ww) {
      var dw;
      let {
        store: xw
      } = ww;
      const Kw = (0, rS.j)(pK, xw.get()),
        [ow, vw] = (0, sw.useState)(!1),
        {
          t: Ow
        } = (0, nK.I)(),
        Ww = (0, Do.c)(),
        Sw = (0, bK.o)(),
        Cw = "inventory" === (0, mK.C)(Sw),
        Hw = Sw.length > 0 && !Cw;
      if (! function(ww) {
          return null !== ww.name || null !== ww.side
        }(Kw) || Hw || "off" === Kw.tutorial) return null;
      const bw = hK(Kw.rows),
        mw = bw.filter((ww => ww.done)).length,
        Dw = function(ww, dw) {
          const xw = rK(ww);
          let sw = 0;
          return ww.filter(((ww, Kw) => !!ww.justFinished || !(ww.done || Kw < xw || sw > dw) && (sw++, !0)))
        }(Kw.rows, Ww ? 0 : 2),
        Yw = Ww ? Dw : function(ww, dw) {
          const xw = dw.filter((ww => !ww.justFinished));
          if (xw.length < 2) return [...dw];
          const sw = ww.indexOf(xw[0]),
            Kw = ww.indexOf(xw[xw.length - 1]),
            ow = new Set(hK(ww));
          return ww.filter(((ww, xw) => dw.includes(ww) || ww.done && ow.has(ww) && xw > sw && xw < Kw))
        }(Kw.rows, Dw),
        tw = ow ? Kw.rows : Yw,
        Mw = ow || Ww ? [] : function(ww, dw) {
          const xw = new Array(dw.length + 1).fill(0),
            sw = new Set(hK(ww));
          let Kw = 0;
          for (const ow of ww) Kw < dw.length && ow === dw[Kw] ? Kw++ : ow.done && sw.has(ow) && xw[Kw]++;
          return xw
        }(Kw.rows, Yw),
        nw = ow || Yw.length < Kw.rows.length || null !== Kw.reward,
        Vw = jK(Kw),
        Iw = Vw ? Ow(`${RS}questLineComplete`) : Kw.tier ? LS(Ow, Kw.tier) : Ow(`${RS}currentQuest`),
        Nw = function(ww) {
          var dw, xw;
          if (jK(ww)) return null;
          const sw = null === (dw = ww.chapters) || void 0 === dw ? void 0 : dw.find((dw => {
            let [xw] = dw;
            return xw === ww.tier
          }));
          if (!sw) return null;
          const Kw = sw[1].filter((ww => !ww[4]));
          if (0 === Kw.length) return null;
          const ow = null === (xw = ww.name) || void 0 === xw ? void 0 : xw[0],
            vw = ww => Kw.findIndex((dw => dw[0] === ow && (!ww || !dw[3]))),
            Ow = vw(!0),
            Ww = Ow >= 0 ? Ow : vw(!1);
          if (Ww >= 0) return [Ww + 1, Kw.length];
          const Sw = Kw.filter((ww => ww[3])).length;
          return [Math.min(Sw + 1, Kw.length), Kw.length]
        }(Kw);
      return (0, Yo.jsx)(tm.h, {
        placement: "topRight",
        children: (0, Yo.jsx)(Em, {
          expanded: ow,
          inventoryOpen: Cw,
          children: (0, Yo.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: zS,
            children: [null !== Kw.name && (0, Yo.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Yo.jsx)(Jm, {
                pulse: Kw.pulse
              }), (0, Yo.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Yo.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Iw, Nw && (0, Yo.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Ow(`${RS}questPlaceLabel`, {
                      n: String(Nw[0]),
                      total: String(Nw[1])
                    }),
                    children: Ow(`${RS}questPlace`, {
                      n: String(Nw[0]),
                      total: String(Nw[1])
                    })
                  }), Kw.tier && Kw.core && !Vw && (0, Yo.jsx)(gS, {
                    core: Kw.core,
                    t: Ow
                  })]
                })
              }), (0, Yo.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ow(`${RS}${Kw.name[0]}`, GS(Kw.name[1]))
              }), (bw.length > 1 || nw) && (0, Yo.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [bw.length > 1 && (0, Yo.jsx)(wC, {
                  rows: bw,
                  t: Ow
                }), nw && (0, Yo.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": ow,
                  onClick: () => {
                    vw(!ow)
                  },
                  children: [(0, Yo.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Ow(`${RS}questStepsToggle`, {
                      done: String(mw),
                      total: String(bw.length)
                    })
                  }), (0, Yo.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: ow ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Yo.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [tw.map(((ww, dw) => {
                  var ow;
                  const vw = ww.current && Kw.depth;
                  return (0, Yo.jsxs)(sw.Fragment, {
                    children: [(null !== (ow = Mw[dw]) && void 0 !== ow ? ow : 0) > 0 && (0, Yo.jsx)(fm, {
                      amount: Mw[dw],
                      t: Ow
                    }), (0, Yo.jsx)(dC, {
                      row: ww,
                      view: Kw,
                      t: Ow,
                      extra: vw && (0, Yo.jsx)(Mm, {
                        depth: vw,
                        store: xw,
                        t: Ow
                      })
                    })]
                  }, ww.id)
                })), (null !== (dw = Mw[tw.length]) && void 0 !== dw ? dw : 0) > 0 && (0, Yo.jsx)(fm, {
                  amount: Mw[tw.length],
                  t: Ow
                }), Kw.also.length > 0 && (0, Yo.jsx)(nm, {
                  also: Kw.also,
                  view: Kw,
                  t: Ow
                })]
              }), ow && Kw.reward && (0, Yo.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Ow(`${RS}questReward`), (0, Yo.jsx)(ZS, {
                  item: Kw.reward
                }), eS(Ow, Kw.itemNames[Kw.reward], Kw.reward)]
              })]
            }), Kw.side && (0, Yo.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [aK(Kw, Date.now()) && (0, Yo.jsx)(Jm, {
                pulse: Kw.sideCameUpAt
              }), (0, Yo.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Ow(`${RS}questSide`)
              }), (0, Yo.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ow(`${RS}${Kw.side.name[0]}`, GS(Kw.side.name[1]))
              }), (0, Yo.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Yo.jsx)(dC, {
                  row: Kw.side.row,
                  view: Kw,
                  t: Ow
                })
              })]
            })]
          })
        })
      })
    }
    const Tm = "baf2ToastView";
    class Um {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ww, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ww,
          holdMs: dw
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ww = this.dropCovered();
          ww && this.show(ww.message, ww.holdMs)
        }), 250));
        const xw = this.dropCovered();
        null !== xw && (xw.holdMs > 0 || "baf2ToastCelebrate" === xw.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ww.baf2ToastStyle && this.show(xw.message, xw.holdMs);
        const sw = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ww.baf2ToastStyle && sw > 0) return this.pending = {
          message: ww,
          holdMs: dw
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ww = this.pending;
          this.pending = null, ww && this.present(ww.message, ww.holdMs)
        }), sw));
        this.present(ww, dw)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ww, dw) {
        this.clearTimers(), this.pending = null;
        const xw = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ww.baf2ToastText,
          style: ww.baf2ToastStyle,
          swapped: xw,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ww.baf2ToastStyle ? 1500 : dw), this.Mb();
        const sw = Math.min(8e3, Math.max(1e3, ww.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), sw)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Mb(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Mb()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ww = this.covering;
        return this.covering = null, ww
      }
      Mb() {
        EK.m.Mb(Tm, this.view, !0)
      }
    }
    var im = xw(77),
      am = xw(2044);
    const Am = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function jm(ww) {
      let {
        store: dw
      } = ww;
      const xw = (0, rS.j)(Tm, dw.get()),
        sw = null !== (0, bK.t)(),
        Kw = xw && (0, Yo.jsxs)("div", {
          className: YK()("Baf2Toast", Am[xw.style], {
            Swapped: xw.swapped,
            Leaving: xw.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === xw.style && (0, Yo.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Yo.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Yo.jsx)(NK.c, {
              text: xw.text
            })
          })]
        }, xw.id);
      return sw ? (0, im.createPortal)((0, Yo.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Kw
      }), (0, am.d)()) : (0, Yo.jsx)(tm.h, {
        children: Kw
      })
    }
    const hm = "baf2AreaView";
    class qm {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ww, dw) {
        dw && function(ww) {
          return "home" === ww.baf2AreaPlace && void 0 !== ww.baf2AreaNameText
        }(ww) ? this.held = ww : this.show(ww)
      }
      release() {
        const ww = this.held;
        null !== ww && this.show(ww)
      }
      show(ww) {
        this.clearTimer(), this.held = null;
        const dw = void 0 === ww.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ww,
          ms: dw
        }, this.Mb(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Mb()
        }), dw)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Mb() {
        EK.m.Mb(hm, this.view, !0)
      }
    }

    function um(ww) {
      var dw;
      let {
        store: xw
      } = ww;
      const {
        t: sw
      } = (0, nK.I)(), Kw = (0, rS.j)(hm, xw.get());
      if (!Kw) return null;
      const {
        area: ow
      } = Kw, vw = ow.baf2AreaResetMinutes;
      return (0, Yo.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": ow.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Kw.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Yo.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), ow.baf2AreaHeading && (0, Yo.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: sw(ow.baf2AreaHeading)
        }), (0, Yo.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (dw = ow.baf2AreaNameText) && void 0 !== dw ? dw : sw(ow.baf2AreaName)
        }), ow.baf2AreaNote && (0, Yo.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: sw(ow.baf2AreaNote)
        }), void 0 !== vw && (0, Yo.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: sw("buildAFactory2Game:areaWildsReset", {
            time: mo(sw, 60 * vw)
          })
        })]
      }, Kw.id)
    }
    const rm = "baf2GearGauge";
    class lm {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Gb(ww) {
        var dw;
        if (this.clearLinger(), null === ww.gearPowerKind) return void this.set(null);
        const xw = "jetpack" === ww.gearPowerKind && (sw = ww.gearChargeState, Kw = ww.gearCharge, "flying" === sw || "charging" === sw || "outOfCharge" === sw || "ceiling" === sw || "offPlot" === sw || "noPower" === sw && Kw <= 0);
        var sw, Kw;
        const ow = !0 === (null === (dw = this.view) || void 0 === dw ? void 0 : dw.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          vw = xw || "jetpack" === ww.gearPowerKind && ow;
        this.set({
          gauge: ww,
          jetShown: vw
        }), vw && !xw && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ww) {
        this.view = ww, EK.m.Mb(rm, ww, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const km = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Qm(ww) {
      let {
        store: dw
      } = ww;
      const xw = (0, rS.j)(rm, dw.get());
      return xw ? "jetpack" === xw.gauge.gearPowerKind ? (0, Yo.jsx)(Rm, {
        view: xw
      }) : (0, Yo.jsx)(zm, {
        gauge: xw.gauge
      }) : null
    }

    function Rm(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), {
        gauge: sw
      } = dw, Kw = sw.gearChargeMax > 0 ? Math.max(0, Math.min(1, sw.gearCharge / sw.gearChargeMax)) : 0, ow = km[sw.gearChargeState], vw = ow ? xw(ow) : null;
      return (0, Yo.jsxs)("div", {
        className: YK()("Baf2JetArc", {
          Shown: dw.jetShown,
          Low: Kw < .2,
          Warm: Kw >= .2 && Kw < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Kw)
        },
        "aria-hidden": !dw.jetShown,
        children: [(0, Yo.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Yo.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: em,
            pathLength: 100
          }), (0, Yo.jsx)("path", {
            className: "Baf2JetArcFill",
            d: em,
            pathLength: 100
          })]
        }), (0, Yo.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Kw), "%"]
        }), vw && (0, Yo.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: vw
        })]
      })
    }

    function zm(ww) {
      let {
        gauge: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), sw = function(ww, dw) {
        switch (dw.gearPowerKind) {
          case "skyPack":
            return ww("buildAFactory2Game:gearSkyPack", {
              charge: dw.gearCharge,
              max: dw.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ww("buildAFactory2Game:gearIslandDraw", {
              power: od(dw.gearIslandPower),
              cost: od(dw.gearCostPerUse)
            });
          case "barrier":
            return ww("buildAFactory2Game:gearBarrier", {
              shield: Math.round(dw.gearCharge),
              max: dw.gearChargeMax,
              power: od(dw.gearIslandPower)
            });
          default:
            return null
        }
      }(xw, dw);
      return null === sw ? null : (0, Yo.jsx)(tm.h, {
        children: (0, Yo.jsx)("div", {
          className: YK()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === dw.gearChargeState || "outOfCharge" === dw.gearChargeState
          }),
          role: "status",
          children: sw
        })
      })
    }
    const em = (() => {
      const ww = ww => {
        const dw = ww * Math.PI / 180;
        return `${(40*Math.cos(dw)).toFixed(2)} ${(40*Math.sin(dw)).toFixed(2)}`
      };
      return `M ${ww(160)} A 40 40 0 1 1 ${ww(380)}`
    })();
    class Gm {
      constructor(ww) {
        this.onElement = ww, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Gb(ww) {
        let dw = ww.baf2LabelsReset || ww.baf2LabelsIsland !== this.island;
        dw && (this.labels.clear(), this.island = ww.baf2LabelsIsland);
        for (const [xw, sw, Kw, ow, vw] of ww.baf2LabelsList) {
          const ww = `${xw},${sw},${Kw}`,
            Ow = this.labels.get(ww);
          null === ow ? dw = this.labels.delete(ww) || dw : Ow && Ow.item === ow && (Ow.count === vw || Ow.count >= 0 && vw >= 0) ? Ow.count !== vw && (Ow.count = vw, this.writeCount(ww, vw)) : (this.labels.set(ww, {
            key: ww,
            pos: [xw, sw, Kw],
            item: ow,
            count: vw
          }), this.writeCount(ww, vw), dw = !0)
        }
        if (this.changes++, dw) {
          this.snapshot = [...this.labels.values()];
          for (const ww of this.listeners) ww()
        }
      }
      bindCount(ww) {
        const dw = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ww}`;
        let xw = this.countRefs.get(dw);
        return xw || (xw = xw => {
          var sw, Kw;
          xw ? (this.countElements.set(dw, xw), this.writeCount(ww, null !== (sw = null === (Kw = this.labels.get(ww)) || void 0 === Kw ? void 0 : Kw.count) && void 0 !== sw ? sw : -1)) : (this.countElements.delete(dw), this.countRefs.delete(dw))
        }, this.countRefs.set(dw, xw)), xw
      }
      setCountWords(ww) {
        this.countWords = ww;
        for (const [dw, xw] of this.labels) this.writePart(`words|${dw}`, ww(xw.count), xw.count)
      }
      writeCount(ww, dw) {
        this.writePart(`bare|${ww}`, Ho(dw), dw), this.countElements.has(`words|${ww}`) && this.writePart(`words|${ww}`, this.countWords(dw), dw)
      }
      writePart(ww, dw, xw) {
        const sw = this.countElements.get(ww);
        if (!sw || xw < 0) return;
        const Kw = sw.firstChild;
        Kw && 3 === Kw.nodeType && !Kw.nextSibling ? Kw.nodeValue !== dw && (Kw.nodeValue = dw) : sw.textContent !== dw && (sw.textContent = dw)
      }
      list() {
        return this.snapshot
      }
      at(ww) {
        return this.labels.get(`${ww[0]},${ww[1]},${ww[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      bind(ww) {
        let dw = this.refs.get(ww);
        return dw || (dw = dw => {
          const xw = this.elements.get(ww);
          var sw, Kw;
          xw && (null === (sw = this.onElement) || void 0 === sw || sw.call(this, xw, !1));
          dw ? (this.elements.set(ww, dw), null === (Kw = this.onElement) || void 0 === Kw || Kw.call(this, dw, !0)) : (this.elements.delete(ww), this.refs.delete(ww))
        }, this.refs.set(ww, dw)), dw
      }
      onAfterRender(ww, dw, xw, sw) {
        for (const Kw of this.snapshot) {
          const ow = this.elements.get(Kw.key);
          if (!ow) continue;
          if (sw(Kw.key)) {
            (0, kb.e)(ow, !0);
            continue
          }
          const vw = (0, Fb.e)(ow, ww, dw, Kw.pos, 1.1, 24);
          vw && xw.add(vw, ow, 0, !1)
        }
      }
    }
    const Fm = (0, sw.memo)((function(ww) {
        let {
          item: dw
        } = ww;
        return (0, Yo.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Yo.jsx)(IK.e, {
            itemName: dw,
            amount: 0
          })
        })
      })),
      Zm = (0, sw.memo)((function(ww) {
        let {
          label: dw,
          bindRef: xw,
          countRef: sw,
          wordsRef: Kw
        } = ww;
        return (0, Yo.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: xw,
          hidden: !0,
          children: [(0, Yo.jsx)(Fm, {
            item: dw.item
          }), dw.count >= 0 && (0, Yo.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Yo.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Kw
            }), (0, Yo.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: sw
            })]
          })]
        })
      })),
      Xm = (0, sw.memo)((function(ww) {
        let {
          store: dw
        } = ww;
        const {
          t: xw
        } = (0, nK.I)(), [Kw, ow] = (0, sw.useState)((() => dw.list()));
        return (0, sw.useEffect)((() => (ow(dw.list()), dw.subscribe((() => {
          ow(dw.list())
        })))), [dw]), (0, sw.useEffect)((() => {
          dw.setCountWords((ww => xw("buildAFactory2Game:labelSiloCount", {
            count: Ho(ww)
          })))
        }), [dw, xw]), (0, Yo.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Kw.map((ww => -2 === ww.count ? null : (0, Yo.jsx)(Zm, {
            label: ww,
            bindRef: dw.bind(ww.key),
            countRef: dw.bindCount(ww.key),
            wordsRef: dw.bindCount(ww.key, "words")
          }, ww.key)))
        })
      })),
      Bm = {
        read: () => !0,
        write: () => {}
      };

    function Lm(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }

    function gm(ww) {
      let [dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw] = ww;
      const mw = void 0 === Hw || void 0 === bw ? function(ww) {
        return [Math.floor((ww - 1) / 2), 0]
      }(ow) : [Hw, bw];
      return {
        kind: 0 === Ww ? "reactor" : "battery",
        box: jx([dw, xw, sw], Kw, ow, vw, Ow, mw),
        formed: 1 === Sw,
        level: Cw
      }
    }
    class wD {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bm;
        this.guideSetting = ww, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ww.read()
      }
      Gb(ww) {
        var dw;
        const xw = new Map;
        for (const sw of ww.baf2RxPlanList) {
          const ww = gm(sw);
          xw.set(Lm(ww.box.ctrl), ww)
        }
        this.plans = xw, this.layouts = new Map((null !== (dw = ww.baf2RxLayouts) && void 0 !== dw ? dw : []).map((ww => {
          let [dw, xw, sw, Kw] = ww;
          return [Lm([dw, xw, sw]), Kw]
        }))), this.predicted.clear(), ww.baf2RxFormedAt && (this.formed = {
          ctrl: ww.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const sw of [...this.startersOff]) {
          const ww = xw.get(sw);
          ww && !ww.formed || this.startersOff.delete(sw)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ww => this.planByKey(ww)))
      }
      planAt(ww) {
        return this.planByKey(Lm(ww))
      }
      predictSize(ww, dw) {
        this.predicted.set(Lm(ww), dw), this.changed()
      }
      unpredict(ww) {
        this.predicted.delete(Lm(ww)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ww) {
        var dw;
        const xw = Lm(ww);
        return this.predicted.has(xw) ? null : null !== (dw = this.layouts.get(xw)) && void 0 !== dw ? dw : null
      }
      showsStarter(ww) {
        return !this.startersOff.has(Lm(ww))
      }
      setStarter(ww, dw) {
        const xw = Lm(ww);
        dw ? this.startersOff.delete(xw) : this.startersOff.add(xw), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ww) {
        this.guide = ww, this.guideSetting.write(ww), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ww) {
        const dw = this.plans.get(ww);
        if (!dw) return null;
        const xw = this.predicted.get(ww);
        return xw ? {
          ...dw,
          box: qx(dw.box, dw.kind, xw[0], xw[1], xw[2])
        } : dw
      }
      changed() {
        this.version++;
        for (const ww of this.listeners) ww()
      }
    }
    var dD = xw(952),
      xD = xw(65617);

    function sD(ww, dw) {
      const xw = ww.w - 2,
        sw = ww.d - 2;
      return 1 === function(ww, dw, xw, sw) {
        const [Kw, ow, vw] = ww;
        if (Number(Kw <= 2) + Number(ow <= 2) + Number(vw <= 2) >= 2) return function(ww, dw, xw) {
          return (ww + dw + xw) % 2 === 0 ? 1 : 3
        }(dw, xw, sw);
        const [Ow, Ww] = Kw >= ow && Kw >= vw ? [xw, sw] : ow >= vw ? [dw, sw] : [dw, xw];
        return Ow % 2 === 0 && Ww % 2 === 0 ? 1 : 3
      }([xw, ww.h - 2, sw], dw % xw, Math.floor(dw / (xw * sw)), Math.floor(dw / xw) % sw) ? "rod" : "channel"
    }

    function KD(ww, dw, xw) {
      if ("reactor" !== ww.kind || ww.formed || !dw) return !1;
      const sw = lx(ww.box);
      for (let Kw = 0; Kw < sw; Kw++) {
        const ww = xw(Kw);
        if (null !== ww && Nx(ww)) return !1
      }
      return !0
    }

    function oD(ww, dw, xw, sw, Kw) {
      var ow;
      let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Ow = Gx(ww.box, dw),
        Ww = Bx(ww.kind, Ow, xw);
      if ("wrong" === Ww || "blocked" === Ww) return "wrong";
      if (!Kw) return null;
      if ("inside" === Ow && "reactor" === ww.kind && "Air" === Px(xw)) {
        if (null !== vw) {
          var Sw;
          const xw = qH[uH(vw, Fx(ww.box, dw))];
          return xw && null !== (Sw = HW(xw)) && void 0 !== Sw ? Sw : null
        }
        if (sw) return sD(ww.box, Fx(ww.box, dw))
      }
      if ("missing" !== Ww) return null;
      const Cw = Lx(ww.kind, Ow);
      return null === Cw ? null : null !== (ow = HW(Cw)) && void 0 !== ow ? ow : null
    }
    const vD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function OD(ww, dw, xw) {
      const sw = xw => {
        const sw = dw(zx(ww.box, xw));
        return null !== sw && function(ww, dw) {
          return "reactor" !== ww.kind || dw !== Qx(ww.box) && "inside" !== Gx(ww.box, dw)
        }(ww, xw) && "ok" !== Bx(ww.kind, Gx(ww.box, xw), sw)
      };
      if (xw) {
        const ow = ex(ww.box, [Math.floor(xw[0]), Math.floor(xw[1]), Math.floor(xw[2])]);
        if (ow >= 0 && (sw(ow) || (Kw = ow, "reactor" === ww.kind && "inside" === Gx(ww.box, Kw) && "Air" === dw(zx(ww.box, Kw))))) return ow
      }
      var Kw;
      const ow = lx(ww.box);
      for (let vw = 0; vw < ow; vw++)
        if (sw(vw)) return vw;
      return -1
    }

    function WD(ww, dw) {
      return Math.floor(dw / (ww.w * ww.d))
    }

    function SD(ww, dw, xw) {
      return xw >= 0 && WD(ww, dw) > WD(ww, xw)
    }

    function CD(ww, dw) {
      return dw >= 0 && ww.h >= 3 && WD(ww, dw) === ww.h - 1
    }

    function HD(ww) {
      const dw = Px(ww);
      return dw === Hx || "Collider" === dw || "Laser" === dw || dw.startsWith("_Collider ")
    }

    function bD(ww, dw, xw, sw) {
      if (sw(ww)) return null;
      if (!vD.every((dw => {
          let [sw, Kw, ow] = dw;
          const vw = xw([ww[0] + sw, ww[1] + Kw, ww[2] + ow]);
          return null !== vw && !Ux("reactor", vw) && "reactor" !== yx(vw)
        }))) return null;
      const Kw = ix("reactor").min,
        ow = jx([ww[0], ww[1], ww[2]], function(ww, dw) {
          const xw = dw[0] - (ww[0] + .5),
            sw = dw[2] - (ww[2] + .5);
          return Math.abs(xw) >= Math.abs(sw) ? xw >= 0 ? 2 : 4 : sw >= 0 ? 1 : 3
        }(ww, dw), Kw, Kw, Kw, hx("reactor", Kw)),
        vw = Qx(ow);
      let Ow = !0;
      for (let Ww = 0; Ww < lx(ow) && Ow; Ww++) {
        if (Ww === vw) continue;
        const ww = zx(ow, Ww),
          dw = xw(ww);
        Ow = !sw(ww) && (null === dw || !HD(dw))
      }
      return {
        box: ow,
        fits: Ow
      }
    }
    const mD = CW,
      DD = "baf2Goal",
      YD = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      tD = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      cD = .4;

    function MD(ww, dw) {
      let [xw, sw, Kw] = ww;
      const ow = (0, xD.s)([xw - .02, sw - .02, Kw - .02], [xw + 1.02, sw + 1.02, Kw + 1.02], .07);
      return dw && (ow.push([
        [xw + .5, sw + 1 + .7, Kw + .5],
        [.08, 1.4, .08]
      ]), ow.push([
        [xw + .5, sw + 1 + 1.4 + .2, Kw + .5],
        [cD, cD, cD]
      ])), ow
    }

    function nD(ww, dw) {
      let [xw, sw, Kw] = dw;
      return ww.isBlockInLoadedChunk(xw, sw, Kw) ? ww.blockIdToBlockName(ww.getBlockId(xw, sw, Kw)) : null
    }
    let VD = null;
    const ID = new Set;
    let ND = null;

    function PD(ww) {
      VD = ww;
      for (const dw of ID) dw(ww)
    }
    class yD {
      constructor(ww) {
        var dw;
        this.plans = ww, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (dw = ww => {
          var dw, xw;
          this.setGoal(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.goal) && void 0 !== dw ? dw : null, null !== (xw = null === ww || void 0 === ww ? void 0 : ww.startsBattery) && void 0 !== xw && xw)
        }, ND ??= [EK.m.subscribe("setDirectionArrow", (ww => {
          let {
            id: dw,
            position: xw,
            text: sw
          } = ww;
          dw === DD && PD({
            goal: [Math.floor(xw[0]), Math.floor(xw[1]), Math.floor(xw[2])],
            startsBattery: JSON.stringify(null !== sw && void 0 !== sw ? sw : null).includes("arrowStartBattery")
          })
        })), EK.m.subscribe("clearDirectionArrow", (ww => {
          let {
            id: dw
          } = ww;
          null !== dw && dw !== DD || PD(null)
        }))], ID.add(dw), dw(VD), () => {
          ID.delete(dw)
        })
      }
      onAfterRender(ww, dw) {
        const xw = performance.now();
        if (this.cues.length > 0) {
          const dw = .55 + .45 * Math.sin(xw / 1100 * Math.PI * 2);
          for (const xw of this.cues) ww.setGameMesh(xw, {
            visibility: dw
          })
        }
        if (xw - this.lastCheckMs < 150) return;
        this.lastCheckMs = xw;
        const sw = this.plans.all().filter((ww => {
            const [xw, sw, Kw] = ww.box.ctrl;
            return (!ww.formed || null !== this.plans.layoutOf(ww.box.ctrl)) && (xw - dw[0]) ** 2 + (sw - dw[1]) ** 2 + (Kw - dw[2]) ** 2 <= 2304
          })),
          Kw = function(ww, dw) {
            const xw = dD.f.Ub,
              sw = new Map;
            for (const ow of dw) {
              const dw = zx(ow.box, 0),
                vw = zx(ow.box, lx(ow.box) - 1),
                Ow = [Math.min(dw[0], vw[0]), Math.min(dw[1], vw[1]), Math.min(dw[2], vw[2])].map((ww => Math.floor(ww / xw))),
                Ww = [Math.max(dw[0], vw[0]), Math.max(dw[1], vw[1]), Math.max(dw[2], vw[2])].map((ww => Math.floor(ww / xw)));
              for (let xw = Ow[0]; xw <= Ww[0]; xw++)
                for (let dw = Ow[1]; dw <= Ww[1]; dw++)
                  for (let ow = Ow[2]; ow <= Ww[2]; ow++) {
                    var Kw;
                    sw.set(`${xw},${dw},${ow}`, null !== (Kw = ww.getChunkVersion(xw, dw, ow)) && void 0 !== Kw ? Kw : -1)
                  }
            }
            return sw
          }(ww, sw);
        this.plans.getVersion() === this.storeVersion && (function(ww, dw) {
          if (ww.size !== dw.size) return !1;
          for (const [xw, sw] of ww)
            if (dw.get(xw) !== sw) return !1;
          return !0
        }(Kw, this.chunkVersions) || xw - this.lastRescanMs < 600) || (this.lastRescanMs = xw, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Kw, this.redraw(ww, sw))
      }
      dispose(ww) {
        this.unwatch(), VD = null, this.clearMeshes(ww), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ww, dw) {
        var xw;
        (null === ww || void 0 === ww ? void 0 : ww.join()) === (null === (xw = this.goal) || void 0 === xw ? void 0 : xw.join()) && dw === this.startsBattery || (this.goal = ww, this.startsBattery = dw, this.storeVersion = -1)
      }
      redraw(ww, dw) {
        const xw = dw => nD(ww, dw),
          sw = new Map,
          Kw = [],
          ow = this.plans.guideOn();
        for (const Sw of dw) {
          const ww = ow && KD(Sw, this.plans.showsStarter(Sw.box.ctrl), (ww => xw(zx(Sw.box, ww)))),
            dw = "reactor" === Sw.kind ? this.plans.layoutOf(Sw.box.ctrl) : null,
            vw = ow && !Sw.formed ? OD(Sw, xw, this.goal) : -1;
          vw >= 0 && Kw.push([zx(Sw.box, vw), CD(Sw.box, vw)]);
          const Ow = lx(Sw.box);
          for (let Kw = 0; Kw < Ow; Kw++) {
            const Ow = zx(Sw.box, Kw),
              Ww = xw(Ow),
              Cw = null === Ww ? null : oD(Sw, Kw, Ww, ww, ow, dw);
            if (null !== Cw) {
              const ww = "wrong" !== Cw && SD(Sw.box, Kw, vw),
                dw = ww ? `${Cw}Dim` : Cw;
              let xw = sw.get(dw);
              xw || (xw = {
                draw: {
                  ghost: Cw,
                  dim: ww
                },
                list: []
              }, sw.set(dw, xw)), xw.list.push(Ow)
            }
          }
        }
        if (ow && this.startsBattery && this.goal) {
          const [ww, dw, Kw] = this.goal, ow = [];
          for (const [sw, vw, Ow] of YD) {
            const Ww = [ww + sw, dw + vw, Kw + Ow];
            "Air" === xw(Ww) && ow.push(Ww)
          }
          if (ow.length > 0) {
            var vw;
            const ww = null !== (vw = sw.get("cell")) && void 0 !== vw ? vw : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ww.list.push(...ow), sw.set("cell", ww)
          }
        }
        const Ow = [...sw.keys()].sort(),
          Ww = [...Ow.map((ww => `${ww}:${sw.get(ww).list.join(";")}`)), `cue:${Kw.join(";")}`].join("|");
        if (Ww !== this.shownKey) {
          this.shownKey = Ww, this.clearMeshes(ww);
          for (const dw of Ow) {
            const {
              draw: xw,
              list: Kw
            } = sw.get(dw);
            this.meshes.push(this.build(ww, xw, Kw))
          }
          for (const [dw, xw] of Kw) this.cues.push((0, xD.n)(ww, MD(dw, xw), tD))
        }
      }
      build(ww, dw, xw) {
        let {
          ghost: sw,
          dim: Kw
        } = dw;
        const {
          size: ow,
          colour: vw,
          alpha: Ow
        } = mD[sw], Ww = xw[0], Sw = [], Cw = [];
        for (const [Hw, bw, mw] of xw)(0, xD.i)(Sw, Cw, [Hw - Ww[0] + .5, bw - Ww[1] + .5, mw - Ww[2] + .5], [ow, ow, ow]);
        return ww.createGameMesh({
          positions: Sw,
          indices: Cw
        }, {
          rgb: vw,
          alpha: Ow * (Kw ? .3 : 1)
        }, Ww)
      }
      clearMeshes(ww) {
        for (const dw of [...this.meshes, ...this.cues]) ww.disposeGameMesh(dw);
        this.meshes = [], this.cues = []
      }
    }
    const ED = [.56, .83, 1],
      fD = [1, .3, .25];
    class JD {
      constructor(ww) {
        this.plans = ww, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ww, dw, xw) {
        var sw;
        const Kw = performance.now();
        if (Kw - this.lastCheckMs < 150) return;
        this.lastCheckMs = Kw;
        const ow = dw => nD(ww, dw),
          vw = null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name,
          Ow = vw && "Reactor Frame" === Px(vw) ? ww.getTargetedBlock() : null,
          Ww = Ow ? [Ow.LJ[0], Ow.LJ[1], Ow.LJ[2]] : null,
          Sw = null !== Ww && "Air" === ow(Ww) && Ww.every(((ww, dw) => Math.abs(ww + .5 - xw[dw]) <= 8)) ? bD(Ww, xw, ow, (ww => this.inPlan(ww))) : null,
          Cw = Sw ? `${Sw.box.ctrl.join()}|${Sw.box.rot}|${Sw.fits}` : "";
        Cw !== this.shownKey && this.show(ww, Cw, Sw)
      }
      dispose(ww) {
        this.clear(ww), this.shownKey = ""
      }
      inPlan(ww) {
        return this.plans.all().some((dw => ex(dw.box, ww) >= 0))
      }
      show(ww, dw, xw) {
        if (this.clear(ww), this.shownKey = dw, !xw) return;
        const {
          box: sw,
          fits: Kw
        } = xw, ow = Kw ? ED : fD, {
          lo: vw,
          hi: Ow
        } = cW(sw);
        this.meshes.push((0, xD.n)(ww, (0, xD.s)(vw, Ow, .05), {
          rgb: ow,
          alpha: 1
        }));
        const Ww = [],
          Sw = zx(sw, 0)[1];
        for (let Cw = 0; Cw < sw.w * sw.d; Cw++) {
          const [ww, , dw] = zx(sw, Cw);
          Ww.push([
            [ww + .5, Sw + .02 + .01, dw + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, xD.n)(ww, Ww, {
          rgb: ow,
          alpha: .25
        }))
      }
      clear(ww) {
        for (const dw of this.meshes) ww.disposeGameMesh(dw);
        this.meshes = []
      }
    }
    const pD = "buildAFactory2Game:";

    function TD(ww, dw, xw) {
      const sw = ww => {
          const [xw, sw, Kw] = ww.box.ctrl;
          return xw === dw[0] && sw === dw[1] && Kw === dw[2]
        },
        Kw = ww.find((ww => sw(ww) || ex(ww.box, dw) >= 0));
      if (!Kw) return null;
      const ow = function(ww, dw, xw) {
        const {
          w: sw,
          h: Kw,
          d: ow
        } = ww.box, vw = "reactor" === ww.kind ? `${pD}rxTitle` : `${pD}batTitle`;
        if (ww.formed) return {
          key: `${pD}lookPlanFormed`,
          kindKey: vw,
          w: sw,
          h: Kw,
          d: ow,
          count: 0
        };
        let Ow = 0,
          Ww = 0;
        for (let Cw = 0; Cw < lx(ww.box); Cw++) {
          const dw = xw(zx(ww.box, Cw)),
            sw = null === dw ? "ok" : Bx(ww.kind, Gx(ww.box, Cw), dw);
          Ow += "missing" === sw ? 1 : 0, Ww += "wrong" === sw || "blocked" === sw ? 1 : 0
        }
        const Sw = function(ww, dw, xw) {
          if (dw < 0 || null === xw) return;
          const sw = Gx(ww.box, dw),
            Kw = Bx(ww.kind, sw, xw);
          return "blocked" === Kw ? `${pD}lookWhy_blocked` : "wrong" === Kw ? "ctrl" === sw ? `${pD}lookWhy_ctrl` : `${pD}lookWhy_reactor_${sw}` : void 0
        }(ww, ex(ww.box, dw), xw([dw[0], dw[1], dw[2]]));
        if (Ow > 0) return {
          key: `${pD}lookPlanToBuild`,
          kindKey: vw,
          w: sw,
          h: Kw,
          d: ow,
          count: Ow,
          why: Sw
        };
        if (Ww > 0) return {
          key: `${pD}lookPlanTakeOut`,
          kindKey: vw,
          w: sw,
          h: Kw,
          d: ow,
          count: Ww,
          why: Sw
        };
        return {
          key: "reactor" === ww.kind ? `${pD}lookPlanNoRods` : `${pD}lookPlanDone`,
          kindKey: vw,
          w: sw,
          h: Kw,
          d: ow,
          count: 0
        }
      }(Kw, dw, xw);
      return "reactor" === Kw.kind && sw(Kw) ? {
        ...ow,
        ctrl: !0
      } : ow
    }

    function UD(ww, dw) {
      return ww === dw || null !== ww && null !== dw && ww.key === dw.key && ww.kindKey === dw.kindKey && ww.w === dw.w && ww.h === dw.h && ww.d === dw.d && ww.count === dw.count && ww.why === dw.why && ww.ctrl === dw.ctrl
    }

    function iD() {
      return performance.now()
    }
    class aD {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iD;
        this.now = ww, this.sentAt = void 0, this.sentAt = ww()
      }
      answered() {
        return this.age() > JK.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class AD {
      constructor() {
        this.echoes = []
      }
      add(ww) {
        this.echoes = this.echoes.filter((ww => !ww.answered())), this.echoes.push(ww)
      }
      answered() {
        var ww, dw;
        return null === (ww = null === (dw = this.echoes.at(-1)) || void 0 === dw ? void 0 : dw.answered()) || void 0 === ww || ww
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ww => ww.answered()))
      }
      age() {
        var ww, dw;
        return null !== (ww = null === (dw = this.echoes.at(-1)) || void 0 === dw ? void 0 : dw.age()) && void 0 !== ww ? ww : null
      }
      clear() {
        this.echoes = []
      }
    }
    class jD {
      constructor(ww) {
        this.send = ww, this.value = null, this.sent = null, this.echoes = new AD, this.down = !1, this.timer = null
      }
      shown(ww) {
        return null === this.value ? ww : this.down || this.value !== this.sent ? this.value : ww === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ww) : this.value
      }
      pendingFor(ww) {
        return null !== this.value && this.value === this.sent && ww !== this.value ? this.echoes.age() : null
      }
      assume(ww, dw) {
        this.disarm(), this.down = !1, this.value = ww, this.sent = ww, this.echoes.clear(), this.echoes.add(dw)
      }
      press() {
        this.down = !0
      }
      drag(ww) {
        this.value = ww, this.arm(this.down ? 1e3 : 400)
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
      arm(ww) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ww)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class hD {
      constructor() {
        this.pending = new Map
      }
      set(ww, dw, xw) {
        var sw;
        const Kw = null !== (sw = this.pending.get(ww)) && void 0 !== sw ? sw : {
          on: dw,
          echoes: new AD
        };
        Kw.on = dw, Kw.echoes.add(xw), this.pending.set(ww, Kw)
      }
      shown(ww) {
        let dw = ww;
        for (const [xw, {
            on: sw,
            echoes: Kw
          }] of this.pending) 0 !== (ww & xw) === sw && Kw.agreeCounts() || Kw.answered() ? this.pending.delete(xw) : dw = sw ? dw | xw : dw & ~xw;
        return dw
      }
      pendingMask() {
        let ww = 0;
        for (const dw of this.pending.keys()) ww |= dw;
        return ww
      }
      pendingFor(ww) {
        let dw = null;
        for (const [sw, {
            on: Kw,
            echoes: ow
          }] of this.pending) {
          if (void 0 !== ww && 0 !== (ww & sw) === Kw) continue;
          const vw = ow.age();
          var xw;
          if (null !== vw) dw = Math.max(null !== (xw = dw) && void 0 !== xw ? xw : 0, vw)
        }
        return dw
      }
      clear() {
        this.pending.clear()
      }
    }
    class qD {
      constructor() {
        this.dims = null, this.echoes = new AD, this.unmet = null
      }
      shown(ww) {
        var dw;
        return this.dims && (uD(this.dims, ww) && this.echoes.agreeCounts() || this.echoes.answered()) && (uD(this.dims, ww) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (dw = this.dims) && void 0 !== dw ? dw : ww
      }
      takeUnmet() {
        const ww = this.unmet;
        return this.unmet = null, ww
      }
      set(ww, dw) {
        this.dims = ww, this.echoes.add(dw)
      }
      pendingFor(ww) {
        return null === this.dims || ww && uD(this.dims, ww) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function uD(ww, dw) {
      return ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
    }
    class rD {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iD;
        this.now = ww, this.taps = new Map
      }
      tap(ww, dw, xw) {
        return !this.busy(ww) && (this.taps.set(ww, {
          at: this.now(),
          done: dw
        }), xw(), !0)
      }
      settle(ww) {
        for (const [dw, xw] of [...this.taps]) xw.done(ww) && this.taps.delete(dw)
      }
      busy(ww) {
        const dw = this.taps.get(ww);
        return !!dw && (!(this.now() - dw.at >= JK.b) || (this.taps.delete(ww), !1))
      }
      busyIds() {
        const ww = new Set;
        for (const dw of [...this.taps.keys()]) this.busy(dw) && ww.add(dw);
        return ww
      }
      clear() {
        this.taps.clear()
      }
    }

    function lD() {
      return performance.now()
    }

    function kD(ww) {
      const dw = ww.baf2RxNeed.map((ww => {
        let [dw, xw] = ww;
        return [dw, xw]
      }));
      return JSON.stringify([ww.baf2RxFormed, dw, ww.baf2RxBad, ww.baf2RxCells])
    }

    function QD(ww, dw) {
      const xw = 0 !== (dw & Aw),
        sw = 0 !== (ww.baf2RxFlags & Aw);
      return !xw || sw || "running" !== ww.baf2RxState && "idle" !== ww.baf2RxState ? !xw && sw && "scram" === ww.baf2RxState && ww.baf2RxFuel > 0 ? "idle" : ww.baf2RxState : "scram"
    }

    function RD(ww) {
      return JSON.stringify([ww.baf2BatFormed, ww.baf2BatNeed, ww.baf2BatBad])
    }

    function zD(ww) {
      return ww.join(",")
    }
    class eD {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class GD {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ww, dw) {
        this.lastAt = ww, this.lastUntil = ww + dw
      }
      answered(ww) {
        return this.lastAt >= ww || ww < this.lastUntil
      }
    }
    class FD {
      constructor(ww, dw) {
        this.send = ww, this.now = dw, this.hold = new qD, this.picked = null, this.notTaken = null
      }
      shown(ww) {
        const dw = this.hold.shown(ww);
        if (this.hold.takeUnmet() && this.picked) {
          var xw;
          const {
            plans: dw,
            ctrl: sw,
            at: Kw
          } = this.picked;
          this.picked = null, dw.unpredict(sw), null === (xw = this.notTaken) || void 0 === xw || xw.call(this, ww, Kw)
        }
        return dw
      }
      pendingFor(ww) {
        return this.hold.pendingFor(ww)
      }
      QD(ww, dw, xw) {
        ww.predictSize(dw, xw), this.picked = {
          plans: ww,
          ctrl: dw,
          at: this.now()
        }, this.send(aw(dw, "plan", ...xw)), this.hold.set(xw, new aD(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class ZD {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lD;
        this.plans = ww, this.readInterior = dw, this.sendRequest = xw, this.now = sw, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new hD, this.throttle = void 0, this.oneShots = void 0, this.listeners = new eD, this.redraw = null, this.size = new FD(xw, sw), this.oneShots = new rD(sw), this.throttle = new jD((ww => this.sendEchoed("throttle", ww)))
      }
      set(ww) {
        !ww.baf2RxOpen && this.raw && zD(this.raw.baf2RxAt) === zD(ww.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ww), this.Mb(ww)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ww) {
        this.size.notTaken = ww
      }
      resize(ww) {
        this.raw && (this.size.QD(this.plans, this.raw.baf2RxAt, ww), this.Mb(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ww = this.raw.baf2RxAt;
        this.plans.setStarter(ww, !this.plans.showsStarter(ww)), this.Mb(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Mb(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Mb(this.raw)
      }
      send(ww) {
        if (this.raw) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          this.sendRequest(aw(this.raw.baf2RxAt, ww, ...xw))
        }
      }
      tap(ww, dw) {
        this.raw && this.oneShots.tap(ww, function(ww, dw) {
          if ("start" === ww) return ww => 0 === (ww.baf2RxFlags & Aw);
          if ("odConfirm" === ww) return ww => 0 !== (ww.baf2RxFlags & jw);
          const xw = kD(dw);
          return ww => kD(ww) !== xw
        }(ww, this.raw), dw) && ("start" === ww && (this.startedAt = this.now()), this.Mb(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Aw, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ww, dw) {
        if (!this.raw) return;
        const xw = ww === Aw ? this.sendEchoed(dw ? "scram" : "start") : this.sendEchoed("od", dw ? 1 : 0);
        this.flags.set(ww, dw, xw), dw && ww === Aw && this.throttle.assume(0, xw), this.Mb(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ww) {
        this.throttle.drag(ww), this.raw && this.Mb(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Mb(this.raw)
      }
      subscribe(ww) {
        return this.listeners.subscribe(ww)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ww) {
        for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
        return this.sendRequest(aw(this.raw.baf2RxAt, ww, ...xw)), new aD(this.now)
      }
      Mb(ww) {
        var dw;
        this.raw = ww;
        const xw = this.flags.shown(ww.baf2RxFlags),
          sw = {
            ...ww,
            baf2RxFlags: xw,
            baf2RxTarget: this.throttle.shown(ww.baf2RxTarget),
            baf2RxState: QD(ww, xw)
          },
          Kw = this.size.shown(sw.baf2RxDims),
          ow = this.throttle.pendingFor(),
          vw = [this.throttle.pendingFor(ww.baf2RxTarget), this.flags.pendingFor(ww.baf2RxFlags), this.size.pendingFor(ww.baf2RxDims)].some((ww => null !== ww)),
          Ow = this.oneShots.busyIds(),
          Ww = sw.baf2RxAt;
        let Sw, Cw, Hw = null,
          bw = [Math.max(0, Kw[0] - 2), Math.max(0, Kw[1] - 2), Math.max(0, Kw[2] - 2)];
        if (sw.baf2RxFormed) {
          const [ww, dw, xw] = sw.baf2RxDims;
          bw = [Math.max(0, ww - 2), Math.max(0, dw - 2), Math.max(0, xw - 2)], Sw = Array.from(sw.baf2RxCells, Number), Cw = `${bw.join(",")}:${sw.baf2RxCells}`
        } else {
          var mw;
          const ww = null === (mw = this.plans.planAt(Ww)) || void 0 === mw ? void 0 : mw.box,
            dw = ww ? qx(ww, "reactor", ...Kw) : jx(Ww, 1, ...Kw, hx("reactor", Kw[0])),
            xw = this.readInterior(dw);
          Hw = rO(bw, xw), Sw = xw, Cw = `${bw.join(",")}:${xw.join("")}`
        }(null === (dw = this.looksOf) || void 0 === dw ? void 0 : dw.key) !== Cw && (this.looksOf = {
          key: Cw,
          looks: eO(bw, Sw)
        }), this.view = {
          status: sw,
          dims: Kw,
          plan: Hw,
          inner: bw,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Ww),
          odConfirmed: this.odConfirmed || 0 !== (sw.baf2RxFlags & kw),
          guide: this.plans.guideOn(),
          throttlePending: null !== ow,
          pendingFlags: this.flags.pendingMask(),
          busy: Ow,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (vw || Ow.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Mb(this.raw)
        }), 250))
      }
    }
    class XD {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lD;
        this.plans = ww, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new eD, this.redraw = null, this.size = new FD(dw, xw), this.oneShots = new rD(xw)
      }
      set(ww) {
        !ww.baf2BatOpen && this.view && zD(this.view.status.baf2BatAt) === zD(ww.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ww), this.Mb(ww)
      }
      tap(ww, dw) {
        if (!this.view) return;
        const xw = RD(this.view.status);
        this.oneShots.tap(ww, (ww => RD(ww) !== xw), dw) && this.Mb(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ww) {
        this.size.notTaken = ww
      }
      resize(ww) {
        this.view && (this.size.QD(this.plans, this.view.status.baf2BatAt, ww), this.Mb(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Mb(this.view.status)
      }
      subscribe(ww) {
        return this.listeners.subscribe(ww)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Mb(ww) {
        const dw = this.size.shown(ww.baf2BatDims),
          xw = this.oneShots.busyIds();
        this.view = {
          status: ww,
          dims: dw,
          capacity: vW(dw, ww.baf2BatDims) ? ww.baf2BatCapacity : ZO(...dw),
          guide: this.plans.guideOn(),
          busy: xw
        }, this.listeners.notify(), xw.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Mb(this.view.status)
        }), 250))
      }
    }
    const BD = "buildAFactory2Game:";

    function LD() {
      var ww;
      const dw = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!dw) return null;
      const xw = dw.querySelector(".ExitButton");
      return function(ww, dw) {
        const xw = dw ? dw.left - 8 : ww.right;
        return {
          left: ww.left,
          top: ww.top,
          width: Math.max(0, xw - ww.left),
          height: ww.height
        }
      }(dw.getBoundingClientRect(), null !== (ww = null === xw || void 0 === xw ? void 0 : xw.getBoundingClientRect()) && void 0 !== ww ? ww : null)
    }
    const gD = (0, sw.memo)((function(ww) {
      let {
        store: dw
      } = ww;
      const {
        t: xw
      } = (0, nK.I)(), [Kw, ow] = (0, sw.useState)((() => dw.get())), [vw, Ow] = (0, sw.useState)((() => performance.now()));
      (0, sw.useEffect)((() => (ow(dw.get()), dw.subscribe((() => {
        ow(dw.get()), Ow(performance.now())
      })))), [dw]);
      const {
        alarm: Ww,
        boomAt: Sw
      } = Kw, Cw = null !== Ww && null !== Ww.secs, [Hw, bw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        if (!Cw) return;
        bw(LD());
        const ww = setInterval((() => {
          Ow(performance.now()), bw(LD())
        }), 250);
        return () => {
          clearInterval(ww)
        }
      }), [Cw]);
      const [mw, Dw] = (0, sw.useState)(!1);
      return (0, sw.useEffect)((() => {
        if (Sw === -1 / 0) return;
        Dw(!0);
        const ww = setTimeout((() => {
          Dw(!1)
        }), 1300);
        return () => {
          clearTimeout(ww)
        }
      }), [Sw]), (0, Yo.jsxs)(Yo.Fragment, {
        children: [null !== Ww && (0, Yo.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: xw(Ww.hot ? `${BD}rxAlarmSiren` : `${BD}rxAlarmDamaged`, {
            amount: String(Ww.damage)
          })
        }), null !== Ww && null !== Ww.secs && (0, Yo.jsx)("div", {
          className: Hw ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Hw && void 0 !== Hw ? Hw : void 0,
          "aria-live": "assertive",
          children: xw(`${BD}rxAlarmCountdown`, {
            amount: String((Yw = Ww.secs, tw = vw - Ww.receivedAt, Math.max(1, Math.ceil(Yw - tw / 1e3))))
          })
        }), mw && (0, Yo.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Yw, tw
    }));
    class wY {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Gb(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const xw = ww.baf2RxAlarmAt.join(",");
        let sw = this.snapshot.boomAt;
        if (ww.baf2RxAlarmBoom) this.byReactor.delete(xw), sw = dw;
        else if (ww.baf2RxAlarmDamage <= 0) this.byReactor.delete(xw);
        else {
          var Kw;
          this.byReactor.set(xw, {
            damage: ww.baf2RxAlarmDamage,
            secs: null !== (Kw = ww.baf2RxAlarmSecs) && void 0 !== Kw ? Kw : null,
            hot: !0 === ww.baf2RxAlarmHot,
            receivedAt: dw
          })
        }
        this.Mb(sw)
      }
      retain(ww) {
        let dw = !1;
        for (const xw of [...this.byReactor.keys()]) ww.has(xw) || (this.byReactor.delete(xw), dw = !0);
        dw && this.Mb(this.snapshot.boomAt)
      }
      has(ww) {
        return this.byReactor.has(ww)
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Mb(ww) {
        let dw = null;
        for (const xw of this.byReactor.values())(!dw || xw.damage > dw.damage) && (dw = xw);
        this.snapshot = {
          alarm: dw,
          boomAt: ww
        };
        for (const xw of this.listeners) xw()
      }
    }
    const dY = {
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

    function xY(ww) {
      return [ww[0], ww[1], ww[2]]
    }

    function sY(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }
    class KY {
      constructor(ww) {
        if (this.plans = ww, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ww;
            return {
              active: this.glows.flatMap((ww => {
                let {
                  record: dw
                } = ww;
                return dw ? [dw] : []
              })),
              log: [...null !== (ww = this.devLog) && void 0 !== ww ? ww : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ww;
        return null !== (ww = this.devLog) && void 0 !== ww ? ww : []
      }
      check(ww, dw, xw) {
        const sw = new Set(dw.map((ww => sY(ww.box.ctrl))));
        for (const vw of function(ww, dw) {
            const xw = [],
              sw = new Map(ww);
            ww.clear();
            for (const Kw of dw) {
              const dw = Lm(Kw.box.ctrl),
                ow = Kw.formed ? Kw.level : 0;
              ww.set(dw, ow), ow > 0 && 0 === sw.get(dw) && xw.push(Kw)
            }
            return xw
          }(this.levels, this.plans.all())) sw.has(sY(vw.box.ctrl)) && this.show(ww, vw, "on", xw);
        const Kw = this.plans.lastFormed();
        if (null === Kw || Kw.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Kw.receivedAt;
        const ow = function(ww, dw) {
          var xw;
          const sw = Lm(ww);
          return null !== (xw = dw.find((ww => Lm(ww.box.ctrl) === sw))) && void 0 !== xw ? xw : null
        }(Kw.ctrl, dw);
        return ow && this.show(ww, ow, "formed", xw), ow
      }
      fade(ww, dw) {
        0 !== this.glows.length && (this.glows = this.glows.filter((xw => {
          let {
            mesh: sw,
            glow: Kw,
            startMs: ow,
            record: vw
          } = xw;
          const Ow = (dw - ow) / dY[Kw].ms;
          return Ow >= 1 ? (ww.disposeGameMesh(sw), vw && (vw.endMs = dw), !1) : (ww.setGameMesh(sw, {
            visibility: "formed" === Kw ? 1 - Ow : Math.sin(Math.PI * Ow)
          }), !0)
        })))
      }
      dispose(ww) {
        for (const {
            mesh: xw
          }
          of this.glows) ww.disposeGameMesh(xw);
        this.glows = [], this.levels.clear();
        const dw = "undefined" !== typeof window ? window : null;
        (null === dw || void 0 === dw ? void 0 : dw.baf2Glows) === this.devAccessor && delete dw.baf2Glows
      }
      show(ww, dw, xw, sw) {
        const {
          lo: Kw,
          hi: ow
        } = cW(dw.box);
        let vw = null;
        this.devLog && (vw = {
          glow: xw,
          ctrl: xY(dw.box.ctrl),
          lo: xY(Kw),
          hi: xY(ow),
          startMs: sw,
          endMs: null
        }, this.devLog.push(vw), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ww, xw, (0, xD.s)(Kw, ow, dY[xw].thick)),
          glow: xw,
          startMs: sw,
          record: vw
        })
      }
      build(ww, dw, xw) {
        const sw = (0, xD.n)(ww, xw, {
          rgb: dY[dw].colour,
          alpha: 1
        });
        return ww.setGameMesh(sw, {
          visibility: 0
        }), sw
      }
    }
    const oY = 1 / .6,
      vY = {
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
        blendMode: VO.b.Standard,
        soft: !0
      },
      OY = {
        ...vY,
        size: [.25, .4],
        count: 2
      };

    function WY(ww) {
      return {
        colours: [ww, ww],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: VO.b.Add,
        soft: !1
      }
    }
    const SY = WY([150, 225, 255]),
      CY = WY([185, 145, 255]),
      HY = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function bY(ww) {
      const dw = yd[ww];
      return null === dw.fuelSlot || Bd(dw) ? HY.includes(ww) ? CY : SY : vY
    }
    const mY = {
        kind: "smokePuff"
      },
      DY = [.2, .025, .2];

    function YY(ww, dw) {
      const [
        [xw, sw, Kw],
        [ow, vw, Ow]
      ] = ww.colours;
      return {
        texture: ww.soft ? mY : "square_particle",
        capacity: dw,
        minLifeTime: ww.life[0] / oY,
        maxLifeTime: ww.life[1] / oY,
        minEmitPower: ww.power[0] * oY,
        maxEmitPower: ww.power[1] * oY,
        minSize: ww.size[0],
        maxSize: ww.size[1],
        emitRate: 0,
        gravity: [0, ww.lift * oY * oY, 0],
        dir1: [-ww.spread, 1, -ww.spread],
        dir2: [ww.spread, 1, ww.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [xw, sw, Kw, ww.alpha],
          maxColor: [ow, vw, Ow, ww.alpha]
        }, {
          timeFraction: 1,
          minColor: [xw, sw, Kw, 0],
          maxColor: [ow, vw, Ow, 0]
        }],
        blendMode: ww.blendMode
      }
    }
    class tY {
      constructor(ww) {
        this.fixed = ww, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ww, dw, xw) {
        var sw;
        if (xw === this.lastFrame) return !1;
        this.lastFrame = xw;
        const Kw = this.at;
        Kw[0] = dw[0] + .5, Kw[1] = dw[1] + 1.025, Kw[2] = dw[2] + .5;
        const ow = null !== (sw = this.fixed) && void 0 !== sw ? sw : Ow() ? OY : vY;
        let vw = this.particles.get(ow);
        return vw || (vw = ww.createParticles(function(ww) {
          return YY(ww, Math.ceil(12 * ww.count * ww.life[1]) + ww.count)
        }(ow), {
          pos: Kw,
          half: DY
        }), this.particles.set(ow, vw)), vw.moveTo(Kw), vw.emit(ow.count), !0
      }
      dispose() {
        for (const ww of this.particles.values()) ww.stop();
        this.particles.clear()
      }
    }
    class cY {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ww) {
        this.indexed = !0;
        for (const dw of Md) {
          const xw = bY(dw);
          for (let sw = 1; sw <= 4; sw++) {
            const Kw = ww.blockNameToBlockId(`${dw}|meta|rot${sw}|Running`, !0);
            if (null === Kw) continue;
            let ow = this.pufferIndexByStyle.get(xw);
            void 0 === ow && (ow = this.pufferList.push(new tY(xw === vY ? null : xw)) - 1, this.pufferIndexByStyle.set(xw, ow)), this.pufferIndexById[Kw] = ow + 1
          }
        }
      }
      onAfterRender(ww, dw) {
        this.indexed || this.index(ww);
        const xw = performance.now(),
          sw = 0 === this.lastMs ? 0 : Math.min(xw - this.lastMs, 250) / 1e3;
        this.lastMs = xw, this.frame++, ww.particlesEnabled() ? (this.scan(ww, dw), this.puff(ww, sw)) : this.sources = []
      }
      dispose() {
        for (const ww of this.pufferList) ww.dispose();
        this.sources = [], this.found = []
      }
      scan(ww, dw) {
        0 === this.scanRow && (this.origin = [Math.floor(dw[0]) - 12, Math.floor(dw[1]) - 6, Math.floor(dw[2]) - 12]);
        const xw = Math.min(this.scanRow + 16, 325),
          [sw, Kw, ow] = this.origin,
          vw = this.hits;
        vw.length = 0;
        for (let Ow = this.scanRow; Ow < xw; Ow++) {
          const dw = sw + Ow % 25,
            xw = Kw + Math.floor(Ow / 25);
          ww.scanBlocks(dw, xw, ow, dw + 1, xw + 1, ow + 25, this.pufferIndexById, vw)
        }
        for (let Ow = 0; Ow < vw.length; Ow += 4) {
          const ww = vw[Ow + 3];
          this.found.push({
            pos: [vw[Ow], vw[Ow + 1], vw[Ow + 2]],
            eW: ww,
            puffer: this.pufferList[this.pufferIndexById[ww] - 1]
          })
        }
        this.scanRow = xw, 325 === xw && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ww, dw) {
        const xw = this.sources.length;
        if (0 !== xw) {
          this.budget = Math.min(this.budget + Math.min(xw / 1.2, 12) * dw, 2);
          for (let dw = 0; dw < xw && this.budget >= 1; dw++) {
            const dw = this.sources[this.cursor % xw];
            this.cursor = (this.cursor + 1) % xw, ww.getBlockId(dw.pos[0], dw.pos[1], dw.pos[2]) === dw.eW && (dw.puffer.puff(ww, dw.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const MY = {
        ...WY([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      nY = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function VY(ww) {
      return 0 === ww.spots.length ? 0 : Math.min(1 * ww.level, 4)
    }

    function IY(ww) {
      return 0 === ww.glass.length ? 0 : Math.min(.75 * ww.level, 3)
    }

    function NY(ww) {
      return `${ww.ctrl.join(",")}:${ww.rot}:${ww.cu},${ww.cv}:${ww.w},${ww.h},${ww.d}`
    }

    function PY(ww, dw) {
      const xw = dw.w - 2,
        sw = dw.h - 2,
        Kw = dw.d - 2,
        ow = [];
      for (let vw = 0; vw < xw * sw * Kw; vw++) {
        const Ow = vw % xw,
          Ww = Math.floor(vw / xw) % Kw,
          Sw = Math.floor(vw / (xw * Kw));
        if (Ow > 0 && Ow < xw - 1 && Ww > 0 && Ww < Kw - 1 && Sw > 0 && Sw < sw - 1) continue;
        const Cw = zx(dw, Zx(dw, vw)),
          Hw = nD(ww, Cw);
        if (null !== Hw && "Fuel Rod" === Px(Hw))
          for (const dw of nY) {
            const xw = [Cw[0] + dw[0], Cw[1] + dw[1], Cw[2] + dw[2]];
            EY(ww, xw) && ow.push(fY(xw, dw))
          }
      }
      return ow
    }

    function yY(ww, dw) {
      const {
        lo: xw,
        hi: sw
      } = cW(dw), Kw = [];
      for (let ow = xw[0]; ow < sw[0]; ow++)
        for (let dw = xw[1]; dw < sw[1]; dw++) {
          const vw = ow === xw[0] || ow === sw[0] - 1 || dw === xw[1] || dw === sw[1] - 1 ? 1 : Math.max(1, sw[2] - 1 - xw[2]);
          for (let Ow = xw[2]; Ow < sw[2]; Ow += vw) {
            const vw = [ow, dw, Ow];
            if (!EY(ww, vw)) continue;
            const Ww = ow === xw[0] ? nY[1] : ow === sw[0] - 1 ? nY[0] : Ow === xw[2] ? nY[5] : Ow === sw[2] - 1 ? nY[4] : dw === xw[1] ? nY[3] : nY[2];
            Kw.push(fY(vw, Ww))
          }
        }
      return Kw
    }

    function EY(ww, dw) {
      const xw = nD(ww, dw);
      return null !== xw && "Reactor Glass" === Px(xw)
    }

    function fY(ww, dw) {
      return [
        [ww[0] + .5 + .55 * dw[0], ww[1] + .5 + .55 * dw[1], ww[2] + .5 + .55 * dw[2]],
        [0 === dw[0] ? .4 : .02, 0 === dw[1] ? .4 : .02, 0 === dw[2] ? .4 : .02]
      ]
    }
    class JY {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ww, dw, xw, sw) {
        const Kw = [],
          ow = new Set;
        for (const Sw of dw) {
          var vw, Ow, Ww;
          const {
            box: dw
          } = Sw;
          if ("reactor" !== Sw.kind || Sw.level <= 0 || (dw.ctrl[0] - xw[0]) ** 2 + (dw.ctrl[1] - xw[1]) ** 2 + (dw.ctrl[2] - xw[2]) ** 2 > 576) continue;
          const Cw = NY(dw);
          ow.add(Cw);
          let Hw = this.spots.get(Cw);
          if ((!Hw || sw - Hw.at > 3e3) && (Hw = {
              at: sw,
              spots: PY(ww, dw),
              glass: yY(ww, dw)
            }, this.spots.set(Cw, Hw)), 0 === Hw.spots.length && 0 === Hw.glass.length) continue;
          const bw = this.sparking.find((ww => ww.key === Cw));
          Kw.push({
            key: Cw,
            level: Sw.level,
            spots: Hw.spots,
            glass: Hw.glass,
            budget: null !== (vw = null === bw || void 0 === bw ? void 0 : bw.budget) && void 0 !== vw ? vw : 0,
            cursor: null !== (Ow = null === bw || void 0 === bw ? void 0 : bw.cursor) && void 0 !== Ow ? Ow : 0,
            glassBudget: null !== (Ww = null === bw || void 0 === bw ? void 0 : bw.glassBudget) && void 0 !== Ww ? Ww : 0
          })
        }
        for (const Sw of this.spots.keys()) ow.has(Sw) || this.spots.delete(Sw);
        this.sparking = Kw
      }
      emit(ww, dw, xw) {
        var sw;
        if (0 === this.sparking.length || !ww.particlesEnabled() || xw === this.lastFrame) return;
        this.lastFrame = xw;
        let Kw = 0,
          ow = 0;
        for (const Dw of this.sparking) Kw += VY(Dw), ow += IY(Dw);
        const vw = Kw > 8 ? 8 / Kw : 1,
          Ow = ow > 6 ? 6 / ow : 1;
        let Ww, Sw = null,
          Cw = null;
        for (const Dw of this.sparking) Dw.budget = Math.min(Dw.budget + VY(Dw) * vw * dw, 2), Dw.budget >= 1 && (!Sw || Dw.budget > Sw.budget) && (Sw = Dw), Dw.glassBudget = Math.min(Dw.glassBudget + IY(Dw) * Ow * dw, 2), Dw.glassBudget >= 1 && (!Cw || Dw.glassBudget > Cw.glassBudget) && (Cw = Dw);
        if (Sw) Sw.budget--, Ww = Sw.spots[Sw.cursor++ % Sw.spots.length];
        else {
          if (!Cw) return;
          Cw.glassBudget--, Ww = Cw.glass[Math.floor(Math.random() * Cw.glass.length)]
        }
        const [Hw, bw] = Ww, mw = null !== (sw = this.emitter) && void 0 !== sw ? sw : this.create(ww, Hw, bw);
        mw.moveTo(Hw, bw), mw.emit(MY.count)
      }
      dispose() {
        var ww;
        null === (ww = this.emitter) || void 0 === ww || ww.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ww, dw, xw) {
        const sw = Math.ceil(14 * MY.count * MY.life[1]) + MY.count;
        return this.emitter = ww.createParticles(YY(MY, sw), {
          pos: dw,
          half: xw
        }), this.emitter
      }
    }
    const pY = [2, 3.2],
      TY = 1 / 3,
      UY = 1 / .6,
      iY = {
        texture: mY,
        capacity: Math.ceil(18 * pY[1]) + 4,
        minLifeTime: pY[0] / UY,
        maxLifeTime: pY[1] / UY,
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
        blendMode: VO.b.Standard
      };
    class aY {
      constructor(ww) {
        this.plans = ww, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new JY, this.frame = 0, this.outline = new KY(ww)
      }
      onAfterRender(ww, dw, xw) {
        const sw = performance.now(),
          Kw = 0 === this.lastMs ? 0 : Math.min(sw - this.lastMs, 250) / 1e3;
        if (this.lastMs = sw, this.outline.fade(ww, sw), this.puff(ww, Kw, xw), this.sparks.emit(ww, Kw, this.frame++), sw - this.lastCheckMs < 150) return;
        this.lastCheckMs = sw;
        const ow = this.plans.all().filter((ww => ww.formed && AY(ww.box.ctrl, xw) <= 4096));
        this.plumes = ow.filter((ww => "reactor" === ww.kind && ww.level > 0)).map((ww => ({
          box: ww.box,
          level: ww.level
        }))), this.updateHums(ww, dw, ow, xw), this.sparks.update(ww, ow, xw, sw), this.chimeFormed(ww, dw, ow, sw)
      }
      dispose(ww) {
        var dw;
        this.outline.dispose(ww), null === (dw = this.steam) || void 0 === dw || dw.dispose(), this.steam = null, this.sparks.dispose();
        for (const xw of this.hums.values()) xw.stop();
        this.hums.clear()
      }
      chimeFormed(ww, dw, xw, sw) {
        const Kw = this.outline.check(ww, xw, sw);
        Kw && ww.playSound(dw, "exp_levelup", .6, 1, {
          vs: [Kw.box.ctrl[0] + .5, Kw.box.ctrl[1], Kw.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ww, dw, xw) {
        const sw = this.plumes;
        if (0 === sw.length || !ww.particlesEnabled()) return void(this.plumeBudget = 0);
        const Kw = sw.reduce(((ww, dw) => ww + 3 * dw.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Kw * dw, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let ow = this.plumeCursor % (Kw / 3);
        this.plumeCursor++;
        let vw = sw[0];
        for (const Hw of sw) {
          if (ow < Hw.level) {
            vw = Hw;
            break
          }
          ow -= Hw.level
        }
        const {
          lo: Ow,
          hi: Ww
        } = cW(vw.box);
        if (function(ww, dw, xw) {
            const sw = Math.max(ww[0] - xw[0], 0, xw[0] - dw[0]),
              Kw = Math.max(ww[2] - xw[2], 0, xw[2] - dw[2]);
            return Math.hypot(sw, xw[1] - dw[1], Kw)
          }(Ow, Ww, xw) < 6 && Math.random() > TY) return;
        const Sw = [(Ow[0] + Ww[0]) / 2, Ww[1] + .05, (Ow[2] + Ww[2]) / 2],
          Cw = [(Ww[0] - Ow[0]) / 2 - .5, .05, (Ww[2] - Ow[2]) / 2 - .5];
        this.steam ??= ww.createParticles(iY, {
          pos: Sw,
          half: Cw
        }), this.steam.moveTo(Sw, Cw), this.steam.emit(1)
      }
      updateHums(ww, dw, xw, sw) {
        const Kw = new Map;
        for (const vw of xw) "reactor" === vw.kind && vw.level > 0 && AY(vw.box.ctrl, sw) <= 576 && Kw.set(`${ow=vw.box.ctrl,`${ow[0]},${ow[1]},${ow[2]}`}:${vw.level}`, vw);
        var ow;
        for (const [vw, Ow] of this.hums) Kw.has(vw) || (Ow.stop(), this.hums.delete(vw));
        for (const [vw, Ow] of Kw) {
          if (this.hums.has(vw)) continue;
          const {
            lo: xw,
            hi: sw
          } = cW(Ow.box), Kw = [(xw[0] + sw[0]) / 2, xw[1], (xw[2] + sw[2]) / 2], ow = ww.playSound(dw, "rocketEngineLoop", .08 + .06 * Ow.level, .55, {
            vs: Kw,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          ow && this.hums.set(vw, ow)
        }
      }
    }

    function AY(ww, dw) {
      return (ww[0] - dw[0]) ** 2 + (ww[1] - dw[1]) ** 2 + (ww[2] - dw[2]) ** 2
    }
    class jY {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Gb(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const sw = [ww.baf2BombAt[0], ww.baf2BombAt[1], ww.baf2BombAt[2]],
          Kw = ww.baf2BombR;
        if (ww.baf2BombBoom) {
          const ww = Math.hypot(dw[0] - sw[0], dw[1] - sw[1], dw[2] - sw[2]);
          this.Mb({
            fuse: null,
            blast: {
              at: sw,
              r: Kw,
              receivedAt: xw,
              distance: ww,
              flash: ww <= 3 * Kw
            }
          })
        } else this.Mb({
          ...this.snapshot,
          fuse: ww.baf2BombMs > 0 ? {
            at: sw,
            r: Kw,
            endsAt: xw + ww.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Mb(ww) {
        this.snapshot = ww;
        for (const dw of this.listeners) dw()
      }
    }
    const hY = (0, sw.memo)((function(ww) {
      var dw;
      let {
        store: xw
      } = ww;
      const {
        t: Kw
      } = (0, nK.I)(), [ow, vw] = (0, sw.useState)((() => xw.get())), [Ow, Ww] = (0, sw.useState)((() => performance.now()));
      (0, sw.useEffect)((() => (vw(xw.get()), xw.subscribe((() => {
        vw(xw.get()), Ww(performance.now())
      })))), [xw]);
      const {
        fuse: Sw,
        blast: Cw
      } = ow;
      (0, sw.useEffect)((() => {
        if (!Sw) return;
        const ww = setInterval((() => {
          Ww(performance.now())
        }), 250);
        return () => {
          clearInterval(ww)
        }
      }), [Sw]);
      const [Hw, bw] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        if (null === Cw || void 0 === Cw || !Cw.flash) return;
        bw(!0);
        const ww = setTimeout((() => {
          bw(!1)
        }), 2500);
        return () => {
          clearTimeout(ww)
        }
      }), [Cw]);
      const mw = Sw ? function(ww, dw) {
        return ww.endsAt <= dw ? 0 : Math.ceil((ww.endsAt - dw) / 1e3)
      }(Sw, Ow) : 0;
      return (0, Yo.jsxs)(Yo.Fragment, {
        children: [mw > 0 && (0, Yo.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Kw("buildAFactory2Game:bombCountdown", {
            amount: String(mw),
            radius: String(null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.r) && void 0 !== dw ? dw : 0)
          })
        }), Hw && (0, Yo.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function qY(ww) {
      const dw = Math.min(4, Math.max(1, ww / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ww / 4)),
        capSpread: Math.min(5 * ww / 8, 24 * dw),
        capThick: 6 * dw,
        stemHalfWidth: 3 * dw,
        puffScale: dw
      }
    }
    class uY {
      constructor() {
        this.held = !1
      }
      hold(ww) {
        ww.getCameraFar() < 1e3 && (ww.setCameraFar(1e3), this.held = !0)
      }
      release(ww) {
        this.held && (this.held = !1, ww.setCameraFar(null))
      }
    }
    const rY = 1 / .6,
      lY = [.2, .1, .2],
      kY = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      QY = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: VO.b.Standard,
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
      RY = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: VO.b.Standard,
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
      zY = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: VO.b.Standard,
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
      eY = {
        texture: mY,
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
        blendMode: VO.b.Add
      };
    class GY {
      constructor(ww) {
        this.store = ww, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new uY, this.timers = []
      }
      onAfterRender(ww, dw) {
        const xw = performance.now(),
          sw = 0 === this.lastMs ? 0 : Math.min(xw - this.lastMs, 250) / 1e3;
        this.lastMs = xw;
        const {
          fuse: Kw,
          blast: ow
        } = this.store.get();
        null !== ow && ow !== this.shownBlast && (this.shownBlast = ow, this.startBlast(ww, dw, ow, xw));
        const vw = ww.particlesEnabled();
        null !== Kw && Kw.endsAt > xw && vw ? this.emitBeacon(ww, Kw, sw, xw) : this.beaconBudget = 0, null !== this.cloud && (xw - this.cloud.startMs > 33e3 ? this.disposeCloud(ww) : (this.far.hold(ww), vw && this.emitCloud(ww, sw, xw)))
      }
      dispose(ww) {
        var dw;
        null === (dw = this.beacon) || void 0 === dw || dw.dispose(), this.beacon = null, this.disposeCloud(ww);
        for (const xw of this.timers) clearTimeout(xw);
        this.timers.length = 0
      }
      emitBeacon(ww, dw, xw, sw) {
        const Kw = dw.endsAt - sw < 5e3 ? 350 : 1e3,
          ow = .5 + .5 * Math.sin(2 * Math.PI * sw / Kw);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * ow * xw, 4), this.beaconBudget < 1) return;
        const vw = Math.floor(this.beaconBudget);
        this.beaconBudget -= vw;
        const [Ow, Ww, Sw] = dw.at, Cw = [Ow + .5, Ww + 1.1, Sw + .5];
        this.beacon ??= ww.createParticles(eY, {
          pos: Cw,
          half: lY
        }), this.beacon.moveTo(Cw), this.beacon.emit(vw)
      }
      startBlast(ww, dw, xw, sw) {
        var Kw;
        null === (Kw = this.beacon) || void 0 === Kw || Kw.dispose(), this.beacon = null, this.disposeCloud(ww);
        const ow = (0, MO.isMobile)() ? .5 : 1;
        this.streams = [QY, RY, zY].map((ww => {
          const dw = Math.round(ww.count * ow);
          return {
            spec: ww,
            particles: null,
            rate: dw / ((ww.toMs - ww.fromMs) / 1e3),
            budget: 0,
            left: dw
          }
        })), this.cloud = {
          blast: xw,
          startMs: sw
        };
        const vw = Math.max(.25, 1 - xw.distance / (6 * xw.r)),
          Ow = xw.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [xw, sw, Kw] of kY) ZY(ww, dw, xw, vw * sw, Kw)
        }), Ow))
      }
      emitCloud(ww, dw, xw) {
        const {
          blast: sw,
          startMs: Kw
        } = this.cloud, ow = xw - Kw, [vw, Ow, Ww] = sw.at, Sw = qY(sw.r);
        for (const Cw of this.streams) {
          const {
            spec: xw
          } = Cw;
          if (Cw.left <= 0 || ow < xw.fromMs) continue;
          Cw.budget += Cw.rate * dw;
          const Kw = Math.min(Math.floor(Cw.budget), Cw.left);
          if (Kw < 1) continue;
          Cw.budget -= Kw, Cw.left -= Kw;
          const Hw = Cw.particles ??= this.createStream(ww, xw, sw);
          if (xw === QY) {
            const ww = Sw.stemHalfWidth;
            Hw.moveTo([vw, Ow + 1, Ww], [ww, 1, ww])
          } else if (xw === RY) {
            const ww = Sw.capSpread * Math.min(1, (ow - xw.fromMs) / 3e3),
              dw = Math.sqrt(Math.random()),
              sw = 2 * Math.random() * Math.PI,
              Kw = Math.cos(sw) * dw,
              Cw = Math.sin(sw) * dw,
              bw = vw + Kw * ww,
              mw = Ww + Cw * ww,
              Dw = Sw.capThick,
              Yw = Ow + Sw.capHeight + Dw * (1 - dw * dw) * 2;
            Hw.setDirections([.7 * Kw, .05, .7 * Cw], [Kw, .2, Cw]), Hw.moveTo([bw, Yw, mw], [Dw, Dw, Dw])
          } else {
            this.ringAngle += 2.39996;
            const ww = Math.cos(this.ringAngle),
              dw = Math.sin(this.ringAngle);
            Hw.setDirections([ww, .05, dw], [ww, .1, dw]), Hw.moveTo([vw + 2 * ww, Ow + .5, Ww + 2 * dw], [0, .5, 0])
          }
          Hw.emit(Kw)
        }
      }
      createStream(ww, dw, xw) {
        const {
          r: sw
        } = xw, Kw = Math.max(dw.life[0], sw / 25), ow = dw === zY ? [.9 * Kw, Kw] : dw.life, vw = qY(sw), Ow = dw === zY ? 1 : vw.puffScale, Ww = {
          texture: mY,
          capacity: dw.count + 4,
          minLifeTime: ow[0] / rY,
          maxLifeTime: ow[1] / rY,
          minSize: dw.size[0] * Ow,
          maxSize: dw.size[1] * Ow,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, dw.gravity * rY * rY, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: dw.from[0],
            maxColor: dw.from[1]
          }, {
            timeFraction: .6,
            minColor: FY(dw.from[0], dw.to[0]),
            maxColor: FY(dw.from[1], dw.to[1])
          }, {
            timeFraction: 1,
            minColor: dw.to[0],
            maxColor: dw.to[1]
          }],
          blendMode: dw.blend
        };
        if (dw === QY) {
          const ww = vw.capHeight / ((ow[0] + ow[1]) / 2);
          Ww.minEmitPower = .9 * ww * rY, Ww.maxEmitPower = 1.05 * ww * rY, Ww.dir1 = [-.1, 1, -.1], Ww.dir2 = [.1, 1, .1]
        } else dw === RY ? (Ww.minEmitPower = 1.2, Ww.maxEmitPower = 2, Ww.dir1 = [-1, .05, -1], Ww.dir2 = [1, .2, 1]) : (Ww.minEmitPower = 39.583333333333336, Ww.maxEmitPower = 41.66666666666667, Ww.dir1 = [1, 0, 0], Ww.dir2 = [1, 0, 0]);
        return ww.createParticles(Ww, {
          pos: xw.at
        })
      }
      disposeCloud(ww) {
        for (const xw of this.streams) {
          var dw;
          null === (dw = xw.particles) || void 0 === dw || dw.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ww)
      }
    }

    function FY(ww, dw) {
      return [(ww[0] + dw[0]) / 2, (ww[1] + dw[1]) / 2, (ww[2] + dw[2]) / 2, .75 * ww[3]]
    }

    function ZY(ww, dw, xw, sw, Kw) {
      try {
        ww.playSound(dw, xw, sw, Kw)
      } catch (ow) {
        console.error(ow)
      }
    }
    const XY = {
        capacity: 720,
        perS: 100
      },
      BY = {
        capacity: 320,
        perS: 44
      };
    class LY {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ww, dw) {
        this.zone = {
          centre: [...ww.centre],
          r: ww.r,
          band: ww.band ? [ww.band[0], ww.band[1]] : void 0
        }, this.endsAt = dw
      }
      stop() {
        this.zone = null
      }
      Gb(ww, dw) {
        const {
          baf2FalloutMs: xw,
          baf2FalloutAt: sw,
          baf2FalloutR: Kw,
          baf2FalloutY: ow
        } = ww;
        xw > 0 && sw && void 0 !== Kw ? this.start({
          centre: sw,
          r: Kw,
          band: ow
        }, dw + xw) : this.stop()
      }
      perS(ww, dw, xw) {
        const sw = this.zone;
        if (!sw) return 0;
        const Kw = this.endsAt - ww;
        return Kw <= 0 ? (this.zone = null, 0) : sw.band && (dw[1] < sw.band[0] || dw[1] > sw.band[1]) || Math.hypot(dw[0] - sw.centre[0], dw[2] - sw.centre[2]) > sw.r ? 0 : xw.perS * Math.min(1, Kw / 5e3)
      }
    }
    const gY = [5, 7],
      wt = [24, 8, 24],
      dt = .5,
      xt = 1 / .6,
      st = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Kt {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, MO.isMobile)();
        this.state = new LY, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ww) {
          return ww ? BY : XY
        }(ww)
      }
      startFallout(ww, dw) {
        this.state.start(ww, dw)
      }
      stopFallout() {
        this.state.stop()
      }
      Gb(ww) {
        this.state.Gb(ww, performance.now())
      }
      onAfterRender(ww, dw) {
        var xw;
        const sw = performance.now(),
          Kw = 0 === this.lastMs ? 0 : Math.min(sw - this.lastMs, 250) / 1e3;
        this.lastMs = sw;
        const ow = this.state.perS(sw, dw, this.tier);
        if (ow <= 0 || !ww.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + ow * Kw, ow / 4);
        const vw = Math.floor(this.budget);
        if (vw < 1) return;
        this.budget -= vw;
        const Ow = this.at;
        Ow[0] = dw[0], Ow[1] = dw[1] + 12, Ow[2] = dw[2];
        const Ww = null !== (xw = this.systems) && void 0 !== xw ? xw : this.create(ww, Ow),
          Sw = this.amounts;
        Sw[0] = 0, Sw[1] = 0;
        for (let Cw = 0; Cw < vw; Cw++) Sw[Math.random() < .3 ? 1 : 0]++;
        for (let Cw = 0; Cw < Ww.length; Cw++) Sw[Cw] > 0 && (Ww[Cw].moveTo(Ow, wt), Ww[Cw].emit(Sw[Cw]))
      }
      dispose() {
        for (const dw of null !== (ww = this.systems) && void 0 !== ww ? ww : []) {
          var ww;
          dw.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ww, dw) {
        return this.systems = st.map((xw => {
          let {
            rgba: [sw, Kw, ow, vw],
            share: Ow
          } = xw;
          const Ww = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Ow),
            minLifeTime: gY[0] / xt,
            maxLifeTime: gY[1] / xt,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [dt, -1, dt],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sw, Kw, ow, 0]
            }, {
              timeFraction: .15,
              minColor: [sw, Kw, ow, vw]
            }, {
              timeFraction: .8,
              minColor: [sw, Kw, ow, vw]
            }, {
              timeFraction: 1,
              minColor: [sw, Kw, ow, 0]
            }],
            blendMode: VO.b.Standard
          };
          return ww.createParticles(Ww, {
            pos: dw,
            half: wt
          })
        })), this.systems
      }
    }
    const ot = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function vt(ww) {
      const dw = /\|rot(\d)/.exec(ww);
      return ot[dw ? Number(dw[1]) : 1]
    }
    var Ot = xw(469),
      Wt = xw(65816);
    const St = new Set(Ot.k);

    function Ct(ww) {
      if (-2 !== ww.count) return null;
      const dw = Lw(ww.item);
      return null !== dw && St.has(dw) ? dw : null
    }

    function Ht(ww) {
      const {
        width: dw,
        height: xw
      } = (0, Wt.b)(ww).hitBoxDimensions;
      return .55 / Math.max(dw, xw)
    }

    function bt(ww, dw, xw) {
      if (!xw) return !1;
      const sw = ww[0] + .5 - dw[0],
        Kw = ww[1] + .5 - dw[1],
        ow = ww[2] + .5 - dw[2];
      return sw * sw + Kw * Kw + ow * ow <= 576
    }

    function mt(ww, dw) {
      return Math.atan2(ww[0], ww[2]) + Math.PI + dw
    }

    function Dt(ww, dw) {
      const xw = 2 * Math.PI;
      return (ww + xw * dw / 1e4) % xw
    }
    class Yt {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ww, this.now = dw, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ww.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ww, dw) {
        if (0 === this.farms.size) return;
        const xw = this.now(),
          sw = Number.isNaN(this.frameMs) ? 0 : Math.min(xw - this.frameMs, 100);
        this.frameMs = xw, xw - this.checkedMs >= 1e3 && (this.checkedMs = xw, this.check(ww, dw));
        for (const Kw of this.farms.values()) Kw.shown && Kw.running && null !== Kw.model && sw > 0 && (Kw.spin = Dt(Kw.spin, sw), Kw.model.setPose(Kw.feet, mt(Kw.front, Kw.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ww of this.farms.values()) this.drop(ww);
        this.farms.clear()
      }
      sync() {
        const ww = new Set;
        for (const dw of this.labels.list()) {
          const xw = Ct(dw);
          if (null === xw) continue;
          ww.add(dw.key);
          const sw = this.farms.get(dw.key);
          if ((null === sw || void 0 === sw ? void 0 : sw.mob) === xw) continue;
          sw && this.drop(sw);
          const [Kw, ow, vw] = dw.pos;
          this.farms.set(dw.key, {
            pos: dw.pos,
            feet: [Kw + .5, ow + 1, vw + .5],
            mob: xw,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [dw, xw] of this.farms) ww.has(dw) || (this.drop(xw), this.farms.delete(dw));
        this.checkedMs = -1 / 0
      }
      check(ww, dw) {
        for (const xw of this.farms.values()) {
          const [sw, Kw, ow] = xw.pos, vw = nD(ww, xw.pos);
          null !== vw && Px(vw) === zw && bt(xw.pos, dw, "Air" === nD(ww, [sw, Kw + 1, ow])) ? (xw.running = vw.endsWith("|Running"), xw.front = vt(vw), null === xw.model && (xw.model = ww.createMobModel(xw.mob, Ht(xw.mob)), null === xw.model) || (xw.model.setPose(xw.feet, mt(xw.front, xw.spin)), xw.shown || (xw.model.setVisible(!0), xw.shown = !0))) : (xw.shown && null !== xw.model && xw.model.setVisible(!1), xw.shown = !1)
        }
      }
      drop(ww) {
        var dw;
        null === (dw = ww.model) || void 0 === dw || dw.dispose(), ww.model = null, ww.shown = !1
      }
    }
    class tt {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ww) {
        var dw;
        this.island = ww.baf2ColIsland, this.islandSite = (dw = ww.baf2ColSite) && 8 === dw.length ? {
          spawnXZ: [dw[0], dw[1]],
          coreXZ: [dw[2], dw[3]],
          minXZ: [dw[4], dw[5]],
          maxXZ: [dw[6], dw[7]]
        } : null, this.views = ww.baf2ColList.map((ww => ({
          entry: Hd(ww)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ww) {
        this.status = ww, this.emit()
      }
      onOpen(ww) {
        this.openHeld = ww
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
        return this.views.map((ww => ww.entry))
      }
      entryAtRoot(ww) {
        var dw;
        return null === (dw = this.views.find((dw => {
          let {
            entry: xw
          } = dw;
          return xw.focus[0] === ww[0] && xw.focus[1] === ww[1] + 1 && xw.focus[2] === ww[2]
        }))) || void 0 === dw ? void 0 : dw.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ww, dw) {
        return NW(this.entries(), ww, dw)
      }
      lookSource() {
        return {
          handles: ww => os(ww) >= 0 || vs(ww),
          line: (ww, dw) => this.lookLine(ww, dw),
          version: () => this.beamsVersion
        }
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ww of this.listeners) ww()
      }
    }
    const ct = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ww => ww / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ww => [ww, ww + 1, ww + 2, ww, ww + 2, ww + 3]))
    };

    function Mt(ww, dw, xw, sw, Kw, ow, vw) {
      let Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Ww = Math.cos(Ow),
        Sw = Math.sin(Ow),
        Cw = ww.positions.length / 3,
        {
          positions: Hw,
          indices: bw
        } = ct;
      for (let mw = 0; mw < Hw.length; mw += 3) {
        const Ow = Hw[mw] * Kw,
          Cw = Hw[mw + 2] * vw;
        ww.positions.push(dw + Ow * Ww + Cw * Sw, xw + Hw[mw + 1] * ow, sw - Ow * Sw + Cw * Ww)
      }
      for (const mw of bw) ww.indices.push(Cw + mw)
    }

    function nt(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return dw < 1 ? {
        rgb: ww,
        alpha: dw
      } : {
        rgb: ww,
        alpha: 1,
        opaque: !0
      }
    }
    class Vt {
      constructor(ww, dw) {
        this.style = ww, this.perSource = dw, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ww) {
        this.sources = ww, 0 === ww.length && (this.budget = 0)
      }
      rb(ww, dw, xw) {
        const sw = this.sources.length;
        if (0 !== sw) {
          var Kw, ow;
          this.budget = Math.min(this.budget + (Kw = sw, ow = this.perSource, Math.min(Kw * ow, qW) * dw), 2);
          for (let dw = 0; dw < sw && this.budget >= 1; dw++) {
            const dw = this.sources[this.cursor % sw];
            this.cursor = (this.cursor + 1) % sw;
            if (!(Math.max(Math.abs(dw.x - xw[0]), Math.abs(dw.y - xw[1]), Math.abs(dw.z - xw[2])) > 32)) return this.puff(ww, dw), void this.budget--
          }
        }
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.dispose(), this.particles = null, this.sources = []
      }
      puff(ww, dw) {
        let {
          x: xw,
          y: sw,
          z: Kw,
          h: ow,
          faces: vw
        } = dw;
        const Ow = function(ww, dw, xw, sw, Kw) {
            const [ow, vw, Ow] = Kw[Math.floor(Math.random() * Kw.length)], Ww = .04, Sw = (ww, dw, xw) => ww > 0 ? dw + xw + Ww : ww < 0 ? dw - Ww : dw + .1, Cw = (ww, dw, xw) => ww > 0 ? dw + xw + Ww : ww < 0 ? dw - Ww : dw + xw - .1, Hw = [Sw(ow, ww, 1), Sw(vw, dw, sw), Sw(Ow, xw, 1)], bw = [Cw(ow, ww, 1), Cw(vw, dw, sw), Cw(Ow, xw, 1)];
            return {
              pos: [(Hw[0] + bw[0]) / 2, (Hw[1] + bw[1]) / 2, (Hw[2] + bw[2]) / 2],
              half: [(bw[0] - Hw[0]) / 2, (bw[1] - Hw[1]) / 2, (bw[2] - Hw[2]) / 2],
              out: [ow, vw, Ow]
            }
          }(xw, sw, Kw, ow, vw),
          {
            style: Ww
          } = this,
          Sw = this.particles ??= ww.createParticles(YY(Ww, Math.ceil(Ww.count * qW * Ww.life[1]) + 4), Ow);
        Sw.moveTo(Ow.pos, Ow.half);
        const [Cw, Hw, bw] = Ow.out, mw = Ww.spread;
        Sw.setDirections([Cw - mw, .6 + Hw, bw - mw], [Cw + mw, 1 + Hw, bw + mw]), Sw.emit(Ww.count)
      }
    }
    const It = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Nt {
      constructor() {
        this.green = new Vt(rW.green, jW), this.pink = new Vt(rW.pink, hW), this.colliders = [], this.lastMs = 0
      }
      setSources(ww) {
        this.colliders = ww;
        const dw = [],
          xw = [];
        for (const sw of ww) {
          const [ww, Kw, ow] = sw.focus;
          dw.push({
            x: ww,
            y: Kw - 1,
            z: ow,
            h: 2,
            faces: It
          });
          for (let dw = 0; dw < 4; dw++) {
            if (!sw.live[dw]) continue;
            const [ww, Kw, ow] = Ss(sw.focus, dw, gx.LASER_D), [vw, , Ow] = Ws[dw], Ww = It.filter((ww => ww[0] !== vw || ww[2] !== Ow || 0 !== ww[1]));
            xw.push({
              x: ww,
              y: Kw,
              z: ow,
              h: 1,
              faces: Ww
            })
          }
        }
        this.green.setSources(dw), this.pink.setSources(xw)
      }
      onAfterRender(ww) {
        const dw = performance.now(),
          xw = 0 === this.lastMs ? 0 : Math.min(dw - this.lastMs, 250) / 1e3;
        if (this.lastMs = dw, 0 === this.colliders.length || !ww.particlesEnabled()) return;
        const sw = ww.getCameraPosition();
        this.green.rb(ww, xw, sw), this.pink.rb(ww, xw, sw)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Pt = 1.04,
      yt = nt([1, 120 / 255, 220 / 255]),
      Et = nt([1, .25, .25], .35);
    class ft {
      constructor(ww) {
        this.store = ww, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Nt
      }
      onAfterRender(ww) {
        this.store.version() !== this.builtVersion && this.rebuild(ww);
        const dw = performance.now();
        for (const xw of this.beams) {
          const sw = 1 + .35 * Math.sin(dw / 700 * Math.PI * 2 + xw.phase);
          ww.setGameMesh(xw.mesh, {
            scale: [xw.alongX ? 1 : sw, sw, xw.alongX ? sw : 1]
          })
        }
        this.glow.onAfterRender(ww)
      }
      dispose(ww) {
        this.clear(ww), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ww) {
        this.clear(ww), this.builtVersion = this.store.version();
        const dw = [];
        for (const {
            entry: xw
          }
          of this.store.colliders()) xw.on && xw.live.some(Boolean) && (this.addBeams(ww, xw), dw.push(xw)), xw.blockers.length > 0 && this.addMarkers(ww, xw);
        this.glow.setSources(dw)
      }
      addBeams(ww, dw) {
        const [xw, sw, Kw] = dw.focus, ow = AW - .25, vw = (.25 + AW) / 2;
        for (let Ow = 0; Ow < 4; Ow++) {
          if (!dw.live[Ow]) continue;
          const [Ww, , Sw] = Ws[Ow], Cw = 0 !== Ww, Hw = {
            positions: [],
            indices: []
          };
          Mt(Hw, 0, 0, 0, Cw ? ow : .2, .2, Cw ? .2 : ow);
          const bw = [xw + .5 + Ww * vw, sw + .5, Kw + .5 + Sw * vw],
            mw = ww.createGameMesh(Hw, yt, bw);
          this.meshes.push(mw), this.beams.push({
            mesh: mw,
            alongX: Cw,
            phase: Ow * Math.PI / 2
          })
        }
      }
      addMarkers(ww, dw) {
        const xw = dw.blockers[0],
          sw = {
            positions: [],
            indices: []
          };
        for (const [Kw, ow, vw] of dw.blockers) Mt(sw, Kw - xw[0] + .5, ow - xw[1] + .5, vw - xw[2] + .5, Pt, Pt, Pt);
        this.meshes.push(ww.createGameMesh(sw, Et, xw))
      }
      clear(ww) {
        for (const dw of this.meshes) ww.disposeGameMesh(dw);
        this.meshes = [], this.beams = []
      }
    }
    const Jt = [.56, .83, 1],
      pt = [1, .73, .08],
      Tt = [1, .25, .25],
      Ut = [.85, .85, .85],
      it = [.3, .45, .6];

    function At(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const vw = Kw / 2,
        Ow = Kw + ow;
      for (const Ww of [-vw, vw])
        for (const Kw of [-vw, vw]) Mt(ww, dw, xw + Ww, sw + Kw, Ow, ow, ow), Mt(ww, dw + Ww, xw, sw + Kw, ow, Ow, ow), Mt(ww, dw + Ww, xw + Kw, sw, ow, ow, Ow)
    }

    function jt(ww) {
      return dw => ww.isBlockInLoadedChunk(dw[0], dw[1], dw[2]) && 0 === ww.getBlockId(dw[0], dw[1], dw[2])
    }

    function ht(ww) {
      return ww.map((ww => {
        let {
          free: dw,
          blocked: xw,
          gaps: sw,
          supports: Kw
        } = ww;
        return `${dw.join(";")}|${xw.join(";")}|${sw.join(";")}|${Kw.join(";")}`
      })).join("/")
    }

    function qt(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const ow = dw[0],
        vw = {
          positions: [],
          indices: []
        };
      for (const [Ow, Ww, Sw] of dw) At(vw, Ow - ow[0] + .5, Ww - ow[1] + .5, Sw - ow[2] + .5, sw, Kw);
      return ww.createGameMesh(vw, xw, ow)
    }
    class ut {
      constructor(ww) {
        this.store = ww, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ww, dw, xw) {
        var sw;
        const Kw = null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name;
        if (Kw !== ds && Kw !== ws) return void("" !== this.shownKey && this.show(ww, "", []));
        const ow = performance.now();
        if (ow - this.lastCheckMs >= 200 && (this.lastCheckMs = ow, Kw === ds ? this.check(ww, xw) : this.preview(ww, xw)), this.pulses.length > 0) {
          const dw = 1 + .12 * Math.sin(ow / 1e3 * 1.25 * Math.PI * 2),
            xw = [dw, dw, dw];
          for (const sw of this.pulses) ww.setGameMesh(sw, {
            scale: xw
          })
        }
      }
      dispose(ww) {
        this.clear(ww), this.shownKey = ""
      }
      check(ww, dw) {
        const xw = jt(ww),
          sw = [];
        for (const {
            entry: ow
          }
          of this.store.colliders()) {
          ow.focus.every(((ww, xw) => Math.abs(ww + .5 - dw[xw]) <= gx.GHOST_REACH)) && sw.push(aW(ow, xw))
        }
        const Kw = ht(sw);
        Kw !== this.shownKey && this.show(ww, Kw, sw)
      }
      preview(ww, dw) {
        const xw = ww.getTargetedBlock(),
          sw = xw ? [xw.LJ[0], xw.LJ[1], xw.LJ[2]] : null,
          Kw = null !== sw && sw.every(((ww, xw) => Math.abs(ww + .5 - dw[xw]) <= 8)),
          ow = this.store.site(),
          vw = Kw && ow ? function(ww, dw, xw) {
            const sw = Os(ww);
            if (!sw.every(dw)) return null;
            const Kw = bs(ww, xw);
            return {
              column: sw,
              spots: aW({
                focus: sw[1],
                lasers: [!1, !1, !1, !1],
                open: Kw,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, dw),
              fits: Kw.filter(Boolean).length >= gx.MIN_SPOTS
            }
          }(sw, jt(ww), ow) : null,
          Ow = vw ? [vw.spots] : [],
          Ww = vw ? `preview ${sw.join(",")}|${vw.fits}|${ht(Ow)}` : "";
        var Sw, Cw;
        Ww !== this.shownKey && this.show(ww, Ww, Ow, null !== (Sw = null === vw || void 0 === vw ? void 0 : vw.column) && void 0 !== Sw ? Sw : [], null === (Cw = null === vw || void 0 === vw ? void 0 : vw.fits) || void 0 === Cw || Cw)
      }
      show(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Kw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ww), this.shownKey = dw, sw.length > 0 && this.meshes.push(qt(ww, sw, nt(Kw ? Ut : Tt)));
        for (const {
            free: ow,
            blocked: vw,
            gaps: Ow,
            supports: Ww
          }
          of xw) {
          for (const [dw, xw, sw] of ow) {
            const Kw = {
              positions: [],
              indices: []
            };
            At(Kw, 0, 0, 0);
            const ow = ww.createGameMesh(Kw, nt(Jt), [dw + .5, xw + .5, sw + .5]);
            this.meshes.push(ow), this.pulses.push(ow)
          }
          vw.length > 0 && this.meshes.push(qt(ww, vw, nt(pt))), Ow.length > 0 && this.meshes.push(qt(ww, Ow, nt(Tt), 1.06, .07)), Ww.length > 0 && this.meshes.push(qt(ww, Ww, nt(it)))
        }
      }
      clear(ww) {
        for (const dw of this.meshes) ww.disposeGameMesh(dw);
        this.meshes = [], this.pulses = []
      }
    }
    class rt {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ww) {
        if (!ww.baf2TermOpen) return !1;
        ww.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [dw, xw] of ww.baf2TermItems) xw > 0 ? this.stored.set(dw, xw) : this.stored.delete(dw);
        if (ww.baf2TermHeld && (this.held = new Map(ww.baf2TermHeld)), this.pending = this.pending.filter((dw => dw.seq > ww.baf2TermAcked)), this.silos = ww.baf2TermSilos, this.readOnly = ww.baf2TermReadOnly, this.pocket = !0 === ww.baf2TermPocket, ww.baf2TermReset) this.resort();
        else {
          const ww = new Set(this.order);
          for (const dw of this.stored.keys()) ww.has(dw) || this.order.push(dw)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ww, dw) => this.amount(dw) - this.amount(ww) || ww.localeCompare(dw))), this.changed()
      }
      take(ww, dw) {
        const xw = Wd(ww, this.amount(dw));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: dw,
          amount: xw,
          put: !1
        }), this.recents = [dw, ...this.recents.filter((ww => ww !== dw))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ww,
          baf2TerminalItem: dw
        }
      }
      put(ww, dw) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: dw,
          amount: Wd(ww, this.heldAmount(dw)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ww,
          baf2TerminalItem: dw
        }
      }
      putAll() {
        this.seq++;
        for (const ww of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ww,
          amount: this.heldAmount(ww),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ww) {
        var dw;
        let xw = null !== (dw = this.stored.get(ww)) && void 0 !== dw ? dw : 0;
        for (const sw of this.pending) sw.item === ww && (xw += sw.put ? sw.amount : -sw.amount);
        return Math.max(0, xw)
      }
      heldAmount(ww) {
        var dw;
        let xw = null !== (dw = this.held.get(ww)) && void 0 !== dw ? dw : 0;
        for (const sw of this.pending) sw.put && sw.item === ww && (xw -= sw.amount);
        return Math.max(0, xw)
      }
      heldItems() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((dw => dw === ww || this.heldAmount(dw) > 0))
      }
      items() {
        return this.order.filter((ww => this.amount(ww) > 0))
      }
      recent() {
        return this.recents.filter((ww => this.amount(ww) > 0))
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
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      changed() {
        this.version++;
        for (const ww of this.listeners) ww()
      }
    }
    var lt = xw(65824);
    const kt = {
      isBlock: ww => void 0 !== pw.m[ww],
      harvestType: ww => {
        var dw;
        return null === (dw = pw.m[ww]) || void 0 === dw ? void 0 : dw.harvestType
      },
      harvestLevel: ww => {
        var dw;
        return null === (dw = pw.m[ww]) || void 0 === dw ? void 0 : dw.harvestLevel
      },
      dropsNothing: ww => {
        var dw;
        return null === (null === (dw = pw.m[ww]) || void 0 === dw ? void 0 : dw.drops)
      },
      displayName: ww => {
        var dw;
        return null === (dw = qv.g[ww]) || void 0 === dw ? void 0 : dw.displayName
      },
      description: ww => {
        var dw;
        return null === (dw = qv.g[ww]) || void 0 === dw ? void 0 : dw.description
      },
      harvests: ww => {
        var dw;
        return null === (dw = qv.g[ww]) || void 0 === dw ? void 0 : dw.harvests
      },
      level: ww => {
        var dw;
        return null === (dw = qv.g[ww]) || void 0 === dw ? void 0 : dw.level
      }
    };

    function Qt(ww, dw, xw) {
      return function(ww, dw, xw, sw) {
        var Kw, ow;
        const vw = dw.split("|")[0],
          Ow = ww.isBlock(dw) ? dw : ww.isBlock(vw) ? vw : null;
        if (null === Ow || "rock" !== ww.harvestType(Ow) || ww.dropsNothing(Ow) && !Ts.has(vw)) return null;
        const Ww = xw && "rock" === ww.harvests(xw) ? null !== (Kw = ww.level(xw)) && void 0 !== Kw ? Kw : 0 : null,
          Sw = null !== (ow = null !== sw && void 0 !== sw ? sw : ww.harvestLevel(Ow)) && void 0 !== ow ? ow : 0;
        return (null !== Ww ? Sw <= Ww : 0 === ww.harvestLevel(Ow)) ? null : ns(ww, Sw)
      }(kt, ww, dw, xw)
    }

    function Rt(ww, dw) {
      return function(ww, dw, xw) {
        if (dw === Ms[0]) return [(0, Rw.Wc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Rw.w.whiteUiText)];
        const sw = xw.split("|")[0],
          Kw = ww.isBlock(sw) ? ww.displayName(sw) : void 0,
          ow = "string" === typeof Kw ? Kw : Kw && "translationKey" in Kw ? `$t(${Kw.translationKey})` : sw;
        return [(0, Rw.Wc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: ow
          }
        }, Rw.w.whiteUiText), (0, Rw.Wc)({
          translationKey: `item:${(0,Rw.od)(dw)}`
        }, Rw.w.yellowUiText)]
      }(kt, ww, dw)
    }
    const zt = "buildAFactory2Game:";
    const et = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gt(ww) {
      return ww.endsWith(" Ore")
    }
    const Ft = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Zt = [],
      Xt = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Ft,
        plan: null,
        atomic: Zt
      },
      Bt = "buildAFactory2Game:",
      Lt = new Set(["Splitter", "Sorting Gate"]),
      gt = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class wc {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ww, this.planAt = dw, this.tierOf = xw, this.eW = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Xt, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ww, dw, xw) {
        var sw, Kw, ow;
        let vw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ow = null !== (sw = null === (Kw = ww.Lk(dw)) || void 0 === Kw ? void 0 : Kw.name) && void 0 !== sw ? sw : null,
          Ww = ww.isPlayerCrouching(dw),
          Sw = 0 === xw ? null : this.resolve(ww, xw),
          Cw = null !== Sw && null !== vw && Lt.has(Sw.rootName) && function(ww, dw) {
            return gt.some((xw => {
              let [sw, Kw] = xw;
              const ow = ww.getBlockId(dw[0] + sw, dw[1], dw[2] + Kw);
              return 0 !== ow && "Express Belt" === ww.getMetaInfo(ow).rootName
            }))
          }(ww, vw),
          Hw = this.updatePlan(0 === xw ? null : vw),
          bw = this.tierOf(),
          mw = null === vw ? null : (0, lt.g)(xw),
          Dw = null !== mw && null !== vw && (0, lt.h)(function(ww) {
            return (dw, xw, sw) => ww.getBlockId(dw, xw, sw)
          }(ww), vw[0], vw[1], vw[2], mw),
          Yw = this.readAfloat(ww, xw, vw);
        if (xw === this.eW && Dw === this.missesMaker && Yw === this.afloat && Ow === this.held && Ww === this.crouching && Cw === this.express && bw === this.tier && !Hw && (!this.targetsLive || !this.liveMoved(vw))) return;
        this.eW = xw, this.missesMaker = Dw, this.afloat = Yw, this.held = Ow, this.crouching = Ww, this.express = Cw;
        const tw = Cw && Sw ? function(ww) {
          if (null === ww.info) return null;
          return ww.express ??= {
            ...ww.info,
            detail: `${Bt}lookKeepsUpExpress`,
            detailItem: null
          }, ww.express
        }(Sw) : null !== Sw && Dw && null !== mw ? this.besideMaker(Sw, xw, mw) : null !== Sw && Yw ? this.hanging(Sw) : null !== (ow = null === Sw || void 0 === Sw ? void 0 : Sw.info) && void 0 !== ow ? ow : null;
        this.tier = bw;
        const Mw = Sw && tw ? function(ww, dw) {
          var xw, sw;
          const Kw = pw.m[ww];
          if (!ww.endsWith(" Ore") || "rock" !== (null === Kw || void 0 === Kw ? void 0 : Kw.harvestType) || 0 === Kw.harvestLevel) return null;
          const ow = null !== (xw = Kw.harvestLevel) && void 0 !== xw ? xw : 0,
            vw = dw ? qv.g[dw] : void 0;
          if ("rock" === (null === vw || void 0 === vw ? void 0 : vw.harvests) && (null !== (sw = vw.level) && void 0 !== sw ? sw : 0) >= ow) return null;
          const Ow = (Ww = ow, ns(kt, Ww));
          var Ww;
          if (null === Ow) return null;
          const Sw = (0, ZK.e)(Ow),
            Cw = /^[AEIOU]/.test(Ow) ? "An" : "";
          if ("rock" === (null === vw || void 0 === vw ? void 0 : vw.harvests) && dw) return {
            key: `${Bt}lookToolTooWeak${Cw}`,
            held: (0, ZK.e)(dw),
            needed: Sw
          };
          return {
            key: Ow === Ms[0] ? `${Bt}lookNeedAnyPickaxe` : `${Bt}lookNeedPickaxe${Cw}`,
            held: null,
            needed: Sw
          }
        }(Sw.rootName, Ow) : null;
        this.targetsLive = !0 === (null === Sw || void 0 === Sw ? void 0 : Sw.live) && null !== vw;
        let nw = null;
        this.targetsLive && Sw && vw && this.live && (this.livePos[0] = vw[0], this.livePos[1] = vw[1], this.livePos[2] = vw[2], this.liveVersion = this.live.version(), nw = this.live.line(Sw.rootName, vw));
        const Vw = null === tw ? Ft : function(ww, dw, xw) {
            const sw = function(ww, dw, xw) {
              const sw = Ex(ww);
              if (null === sw) return null;
              const Kw = `${zt}lookPortMode_${sw}`,
                ow = As(dw);
              if (ow && xw) return {
                mode: null,
                detail: Kw,
                next: `${zt}lookWrenchPickUp`,
                nextState: null
              };
              const vw = fx(ww),
                Ow = null === vw ? null : Ex(vw);
              return null === Ow ? {
                mode: null,
                detail: Kw,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Kw,
                next: ow ? `${zt}lookWrenchNext` : `${zt}lookPortWrench`,
                nextState: `${zt}lookPortState_${Ow}`
              }
            }(ww, dw, xw);
            if (null !== sw) return sw;
            const Kw = Xs(ww, dw, xw);
            return null === Kw.mode && null === Kw.next ? Ft : Kw
          }(ww.blockIdToBlockName(xw), Ow, Ww),
          Iw = this.plan,
          Nw = Sw && tw ? this.rowsOf(Sw.rootName, bw) : Zt,
          Pw = this.snapshot;
        if (!(null === tw ? !Pw.visible : Pw.visible && tw === Pw.info && (yw = Mw, Ew = Pw.tool, yw === Ew || null !== yw && null !== Ew && yw.key === Ew.key && yw.held === Ew.held && yw.needed === Ew.needed) && function(ww, dw) {
            return ww === dw || null !== ww && null !== dw && ww.key === dw.key && JSON.stringify([ww.params, ww.keys]) === JSON.stringify([dw.params, dw.keys])
          }(nw, Pw.live) && function(ww, dw) {
            return ww.mode === dw.mode && ww.detail === dw.detail && ww.next === dw.next && ww.nextState === dw.nextState
          }(Vw, Pw.wrench) && UD(Iw, Pw.plan) && Nw === Pw.atomic)) {
          var yw, Ew;
          this.snapshot = null === tw ? {
            ...Pw,
            visible: !1
          } : {
            info: tw,
            visible: !0,
            tool: Mw,
            live: nw,
            wrench: Vw,
            plan: Iw,
            atomic: Nw
          };
          for (const ww of this.listeners) ww()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Xt, this.eW = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ww, dw, xw) {
        if (null === xw || 0 === dw || !Ow() || !Gt(this.resolve(ww, dw).rootName)) return !1;
        const sw = `${xw[0]},${xw[1]},${xw[2]},${dw}`,
          Kw = performance.now();
        return sw === this.afloatKey && Kw - this.afloatAt < dc ? this.afloat : (this.afloatKey = sw, this.afloatAt = Kw, function(ww, dw) {
          for (const [xw, sw, Kw] of et) {
            const ow = dw(ww[0] + xw, ww[1] + sw, ww[2] + Kw);
            if (void 0 === ow || null !== ow && !Gt(ow)) return !1
          }
          return !0
        }(xw, ((dw, xw, sw) => function(ww, dw, xw, sw) {
          if (!ww.isBlockInLoadedChunk(dw, xw, sw)) return;
          const Kw = ww.getBlockId(dw, xw, sw);
          return 0 === Kw ? null : ww.getMetaInfo(Kw).rootName
        }(ww, dw, xw, sw))))
      }
      liveMoved(ww) {
        var dw;
        const {
          livePos: xw
        } = this;
        return null === ww || ww[0] !== xw[0] || ww[1] !== xw[1] || ww[2] !== xw[2] || (null === (dw = this.live) || void 0 === dw ? void 0 : dw.version()) !== this.liveVersion
      }
      updatePlan(ww) {
        const dw = null === ww ? "" : ww.join(","),
          xw = performance.now();
        if (dw === this.planPos && xw - this.planMs < 250) return !1;
        this.planPos = dw, this.planMs = xw;
        const sw = null === ww ? null : this.planAt([ww[0], ww[1], ww[2]]),
          Kw = !UD(sw, this.plan);
        return this.plan = sw, Kw
      }
      besideMaker(ww, dw, xw) {
        let {
          info: sw
        } = ww;
        if (null === sw) return null;
        let Kw = this.besideMakerById.get(dw);
        if (void 0 === Kw) {
          const ww = "cryo" === xw ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Kw = {
            ...sw,
            detail: `${Bt}${ww}`,
            detailItem: null
          }, this.besideMakerById.set(dw, Kw)
        }
        return Kw
      }
      hanging(ww) {
        let {
          info: dw,
          rootName: xw
        } = ww;
        if (null === dw) return null;
        let sw = this.afloatByRoot.get(xw);
        return void 0 === sw && (sw = {
          ...dw,
          detail: `${Bt}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(xw, sw)), sw
      }
      rowsOf(ww, dw) {
        if (null === dw) return Zt;
        const xw = `${ww}|${dw}`;
        let sw = this.rowsByKey.get(xw);
        if (void 0 === sw) {
          const Kw = function(ww, dw) {
            var xw;
            if (!(ww in yd)) return [];
            const sw = null !== (xw = Ed[ww]) && void 0 !== xw ? xw : [],
              Kw = new Map;
            for (const vw of io(ww, dw))
              if ((sw.includes(vw) || Uo(vw.output) && po(vw.output) > Kd(ww)) && po(vw.output) <= dw) {
                var ow;
                const ww = null !== (ow = Kw.get(vw.output)) && void 0 !== ow ? ow : [];
                ww.push(vw.input), Kw.set(vw.output, ww)
              } return Ao([...Kw], (ww => {
              let [dw] = ww;
              return -po(dw)
            })).map((ww => {
              let [dw, xw] = ww;
              return {
                output: dw,
                inputs: xw
              }
            }))
          }(ww, dw);
          sw = Kw.length > 0 ? Kw : Zt, this.rowsByKey.set(xw, sw)
        }
        return sw
      }
      resolve(ww, dw) {
        const {
          rootId: xw,
          rootName: sw
        } = ww.getMetaInfo(dw), Kw = (0, Ox.l)(sw) ? dw : xw;
        let ow = this.byRootId.get(Kw);
        const vw = Ow();
        if (void 0 === ow || ow.nuclear !== vw) {
          var Ww;
          const xw = function(ww) {
            return fs(kt, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww)
          }(sw, ww.blockIdToBlockName(dw));
          ow = {
            info: xw,
            rootName: sw,
            live: null !== xw && !0 === (null === (Ww = this.live) || void 0 === Ww ? void 0 : Ww.handles(sw)),
            nuclear: vw
          }, this.byRootId.set(Kw, ow)
        }
        return ow
      }
    }
    const dc = 500;
    var xc = xw(7265);
    const sc = (0, sw.memo)((function(ww) {
        var dw, xw;
        let {
          store: Kw
        } = ww;
        const {
          t: ow
        } = (0, nK.I)(), [vw, Ow] = (0, sw.useState)(null), {
          top: Ww
        } = (0, xc._)(vw), [Sw, Cw] = (0, sw.useState)((() => Kw.get()));
        (0, sw.useEffect)((() => (Cw(Kw.get()), Kw.subscribe((() => {
          Cw(Kw.get())
        })))), [Kw]);
        const Hw = null !== Sw.info;
        (0, sw.useEffect)((() => {
          if (null === Ww || !Hw) return;
          const ww = document.documentElement;
          return ww.style.setProperty("--baf2-look-target-top", `${Ww}px`), () => {
            ww.style.removeProperty("--baf2-look-target-top")
          }
        }), [Ww, Hw]);
        const {
          isTouchScreen: bw
        } = (0, CK.o)(["isTouchScreen"]), mw = (0, bK.o)().length > 0, {
          info: Dw,
          tool: Yw,
          live: tw,
          wrench: Mw,
          atomic: nw
        } = Sw, Vw = Sw.visible && !mw;
        if (null === Dw) return null;
        const Iw = null !== Mw.detail ? ow(Mw.detail) : null !== (dw = Sw.plan) && void 0 !== dw && dw.ctrl ? ow("buildAFactory2Game:lookPlanCtrl") : null !== Dw.detail ? ow(Dw.detail, null === Dw.detailItem ? void 0 : {
          item: ow(Dw.detailItem)
        }) : null;
        return (0, Yo.jsxs)("div", {
          ref: Ow,
          className: YK()("Baf2LookTarget", {
            Visible: Vw
          }),
          style: null === Ww ? void 0 : {
            top: Ww
          },
          "aria-hidden": !Vw,
          children: [(0, Yo.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: ow(Dw.name)
          }), null !== Sw.plan && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ow(Sw.plan.key, {
              kind: ow(Sw.plan.kindKey),
              w: String(Sw.plan.w),
              h: String(Sw.plan.h),
              d: String(Sw.plan.d),
              count: String(Sw.plan.count)
            })
          }), void 0 !== (null === (xw = Sw.plan) || void 0 === xw ? void 0 : xw.why) && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ow(Sw.plan.why)
          }), null !== Mw.mode && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ow(Mw.mode)
          }), null !== Yw ? (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ow(Yw.key, {
              item: ow(Yw.needed),
              held: null === Yw.held ? "" : ow(Yw.held)
            })
          }) : null !== tw ? (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ow(tw.key, lW(ow, tw))
          }) : null !== Iw && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Iw
          }), nw.length > 0 && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ow("buildAFactory2Game:lookAtomicRecipes", {
              list: nw.map((ww => {
                let {
                  output: dw,
                  inputs: xw
                } = ww;
                const sw = xw.length > 1 ? ` ${ow("buildAFactory2Game:recipeMore",{count:String(xw.length-1)})}` : "";
                return `${ow((0,ZK.e)(xw[0]))}${sw} \u2192 ${ow((0,ZK.e)(dw))}`
              })).join(", ")
            })
          }), null !== Mw.next && (0, Yo.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ow(Mw.next, {
              state: null === Mw.nextState ? "" : ow(Mw.nextState),
              use: ow(bw ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Kc = [],
      oc = [
        [0, -1, 0]
      ];

    function vc(ww) {
      const dw = [ww];
      for (let xw = 1; xw <= 4; xw++) xw > 1 && dw.push(`${ww}|meta|rot${xw}`), dw.push(`${ww}|meta|rot${xw}|Running`);
      return dw
    }

    function Oc(ww, dw) {
      return [Math.floor(ww[0] / dw), Math.floor(ww[1] / dw), Math.floor(ww[2] / dw)]
    }

    function Wc(ww, dw, xw) {
      return `${ww},${dw},${xw}`
    }

    function Sc(ww) {
      const dw = ww.split("|")[0];
      if (!xx(dw)) return Kc;
      const xw = yd[dw];
      if (Fd(xw)) return oc;
      const sw = vt(ww);
      return Zd(xw) ? [
        [-sw[0], -sw[1], -sw[2]]
      ] : tK(xw) ? function(ww, dw) {
        const xw = ww[0] - 2 * dw[0],
          sw = ww[2] - 2 * dw[2],
          Kw = [];
        for (let ow = -1; ow <= 1; ow++)
          for (let dw = -1; dw <= 1; dw++) Kw.push([xw + ow, ww[1], sw + dw]);
        return Kw
      }([0, 0, 0], sw) : Kc
    }
    const Cc = [.5, .5, .5],
      Hc = [.2, .8, .3],
      bc = [.45, 1, .5];
    class mc {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ww) {
        this.indexed = !0;
        for (const dw of Md)
          for (const xw of vc(dw)) {
            const dw = ww.blockNameToBlockId(xw, !0),
              sw = Sc(xw);
            null !== dw && sw.length > 0 && (this.offsetsList.push(sw), this.offsetsIndexById[dw] = this.offsetsList.length)
          }
      }
      onAfterRender(ww, dw) {
        this.indexed || this.index(ww);
        const xw = performance.now();
        if (xw - this.lastCheckMs < 100) return;
        this.lastCheckMs = xw, this.checks++;
        const sw = dD.f.Ub,
          [Kw, ow, vw] = Oc(dw, sw);
        let Ow = !1;
        const Ww = [];
        let Sw = 0;
        for (let Cw = Kw - 2; Cw <= Kw + 2; Cw++)
          for (let dw = ow - 1; dw <= ow + 1; dw++)
            for (let Kw = vw - 2; Kw <= vw + 2; Kw++) {
              const ow = Sw++,
                vw = Wc(Cw, dw, Kw),
                Hw = ww.getChunkVersion(Cw, dw, Kw);
              let bw = this.chunks.get(vw);
              null !== Hw ? (bw || (bw = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(vw, bw)), bw.seenAt = this.checks, bw.checkedVersion !== Hw && (bw.checkedVersion = Hw, Ow = !0), bw.scannedVersion !== Hw && xw - bw.scannedAt >= 500 && Ww.push({
                slot: ow,
                entry: bw,
                origin: [Cw * sw, dw * sw, Kw * sw]
              })) : (Ow ||= void 0 !== bw, this.chunks.delete(vw))
            }
        this.scanDue(ww, Ww) && (Ow = !0);
        for (const [Cw, Hw] of this.chunks) Hw.seenAt !== this.checks && (Ow ||= Hw.machines.length > 0, this.chunks.delete(Cw));
        for (const Cw of this.chunks.values())
          for (const [dw, xw, sw] of Cw.cellChunks)(Math.abs(dw - Kw) > 2 || Math.abs(xw - ow) > 1 || Math.abs(sw - vw) > 2) && this.watchCellChunk(ww, dw, xw, sw) && (Ow = !0);
        for (const [Cw, Hw] of this.cellChunks) Hw.seenAt !== this.checks && this.cellChunks.delete(Cw);
        Ow && this.refresh(ww)
      }
      dispose(ww) {
        this.clearMeshes(ww), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ww, dw) {
        const xw = Math.max(dw.findIndex((ww => {
          let {
            slot: dw
          } = ww;
          return dw >= this.scanFrom
        })), 0);
        let sw = 96;
        for (let Kw = 0; Kw < dw.length; Kw++) {
          const {
            slot: ow,
            entry: vw,
            origin: Ow
          } = dw[(xw + Kw) % dw.length];
          if (sw -= this.scan(ww, vw, Ow), sw <= 0) {
            this.scanFrom = ow + 1;
            break
          }
        }
        return dw.length > 0
      }
      scan(ww, dw, xw) {
        let [sw, Kw, ow] = xw;
        const vw = dD.f.Ub,
          Ow = this.hits;
        Ow.length = 0;
        const Ww = ww.scanBlocks(sw, Kw, ow, sw + vw, Kw + vw, ow + vw, this.offsetsIndexById, Ow),
          Sw = [];
        for (let Cw = 0; Cw < Ow.length; Cw += 4) Sw.push({
          pos: [Ow[Cw], Ow[Cw + 1], Ow[Cw + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Ow[Cw + 3]] - 1]
        });
        return dw.machines = Sw, dw.cellChunks = function(ww, dw) {
          const xw = new Set,
            sw = [];
          for (const {
              pos: Kw,
              offsets: ow
            }
            of ww)
            for (const [ww, vw, Ow] of ow) {
              const ow = Oc([Kw[0] + ww, Kw[1] + vw, Kw[2] + Ow], dw),
                Ww = Wc(...ow);
              xw.has(Ww) || (xw.add(Ww), sw.push(ow))
            }
          return sw
        }(Sw, vw), dw.scannedVersion = dw.checkedVersion, dw.scannedAt = performance.now(), Math.max(Ww, 1)
      }
      watchCellChunk(ww, dw, xw, sw) {
        const Kw = Wc(dw, xw, sw),
          ow = ww.getChunkVersion(dw, xw, sw),
          vw = this.cellChunks.get(Kw);
        return null === ow ? this.cellChunks.delete(Kw) : (null === vw || void 0 === vw ? void 0 : vw.version) === ow ? (vw.seenAt = this.checks, !1) : (this.cellChunks.set(Kw, {
          version: ow,
          seenAt: this.checks
        }), !0)
      }
      refresh(ww) {
        const dw = function(ww, dw) {
            const xw = new Set,
              sw = [];
            for (const {
                pos: Kw,
                offsets: ow
              }
              of ww)
              for (const [ww, vw, Ow] of ow) {
                const ow = Kw[0] + ww,
                  Ww = Kw[1] + vw,
                  Sw = Kw[2] + Ow,
                  Cw = `${ow},${Ww},${Sw}`;
                xw.has(Cw) || (xw.add(Cw), dw(ow, Ww, Sw) && sw.push([ow, Ww, Sw]))
              }
            return sw
          }([...this.chunks.values()].flatMap((ww => ww.machines)), ((dw, xw, sw) => ww.isBlockInLoadedChunk(dw, xw, sw) && 0 === ww.getBlockId(dw, xw, sw))),
          xw = dw.join(";");
        xw !== this.shownKey && (this.shownKey = xw, this.clearMeshes(ww), dw.length > 0 && (this.meshes = [this.build(ww, dw, !1), this.build(ww, dw, !0)]))
      }
      build(ww, dw, xw) {
        const sw = dw[0],
          Kw = [],
          ow = [];
        for (const [vw, Ow, Ww] of dw)(0, xD.e)(Kw, ow, [vw - sw[0] + .5, Ow - sw[1] + .5, Ww - sw[2] + .5], Cc, xw);
        return ww.createGameMesh({
          positions: Kw,
          indices: ow
        }, {
          rgb: xw ? bc : Hc,
          alpha: .4
        }, sw)
      }
      clearMeshes(ww) {
        for (const dw of this.meshes) ww.disposeGameMesh(dw);
        this.meshes = []
      }
    }
    const Dc = 1 / .6,
      Yc = 200,
      tc = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      cc = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Mc = 2 * Math.PI / 3;
    class nc {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tc;
        this.style = ww, this.particles = null, this.points = new Float32Array(800), this.budget = Yc, this.lastMs = 0
      }
      static blade() {
        return new nc(cc)
      }
      Gb(ww, dw) {
        const xw = Math.min(dw.arcStruck, dw.arcPoints.length);
        this.draw(ww, [dw.arcFrom, ...dw.arcPoints], dw.arcPoints.slice(0, xw))
      }
      onBlade(ww, dw) {
        const [xw, sw, Kw] = dw.bladeCentre, [ow, vw] = dw.bladeFacing, Ow = xw - 1.5 * ow, Ww = Kw - 1.5 * vw, Sw = Math.atan2(vw, ow), Cw = [];
        for (let Hw = 0; Hw <= 8; Hw++) {
          const ww = Sw - Mc / 2 + Mc * Hw / 8;
          Cw.push([Ow + 2.5 * Math.cos(ww), sw, Ww + 2.5 * Math.sin(ww)])
        }
        this.draw(ww, Cw, dw.bladeStruck)
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null
      }
      draw(ww, dw, xw) {
        if (!ww.particlesEnabled() || dw.length < 2) return;
        const sw = performance.now();
        this.budget = Math.min(Yc, this.budget + (sw - this.lastMs) / 1e3 * Yc), this.lastMs = sw;
        const Kw = [];
        let ow = 0,
          vw = dw[0];
        for (const Mw of dw.slice(1)) {
          const ww = Math.min(48, Math.round(Math.hypot(Mw[0] - vw[0], Mw[1] - vw[1], Mw[2] - vw[2]) * this.style.perBlock));
          Kw.push([vw, Mw, ww]), ow += ww, vw = Mw
        }
        const Ow = xw.length;
        ow += 10 * Ow;
        const Ww = ow > this.budget ? this.budget / ow : 1;
        if (0 === ow || Ww * ow < 1) return;
        const Sw = dw[0],
          [Cw, Hw, bw] = Sw,
          mw = this.points;
        let Dw = 0;
        const Yw = (ww, dw, xw, sw) => {
          const Kw = 4 * Dw;
          mw[Kw] = ww - Cw, mw[Kw + 1] = dw - Hw, mw[Kw + 2] = xw - bw, mw[Kw + 3] = sw, Dw++
        };
        Kw.forEach(((ww, dw) => {
          let [xw, sw, Kw] = ww;
          const ow = Math.min(Math.floor(Kw * Ww), Yc - Dw),
            vw = Math.hypot(sw[0] - xw[0], sw[1] - xw[1], sw[2] - xw[2]),
            Ow = 0 === dw && vw > 0 ? Math.min(.5, .1 * vw) / vw : 0;
          for (let Ww = 0; Ww < ow; Ww++) {
            const ww = Ow + (Ww + .5) / ow * (1 - Ow);
            Yw(xw[0] + (sw[0] - xw[0]) * ww, xw[1] + (sw[1] - xw[1]) * ww, xw[2] + (sw[2] - xw[2]) * ww, .15)
          }
        }));
        const tw = Math.floor(10 * Ww);
        for (let Mw = 0; Mw < Ow; Mw++) {
          const [ww, dw, sw] = xw[Mw];
          for (let xw = 0; xw < tw && Dw < Yc; xw++) Yw(ww, dw, sw, 2.5)
        }
        this.budget -= Dw, this.particles ??= ww.createParticles(function(ww) {
          const [dw, xw] = ww.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ww.life[0] / Dc,
            maxLifeTime: ww.life[1] / Dc,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [dw[0], dw[1], dw[2], 1],
              maxColor: [xw[0], xw[1], xw[2], 1]
            }, {
              timeFraction: 1,
              minColor: [dw[0], dw[1], dw[2], 0],
              maxColor: [xw[0], xw[1], xw[2], 0]
            }],
            blendMode: VO.b.Add
          }
        }(this.style), {
          pos: Sw
        }), this.particles.emitPoints(Sw, mw, Dw)
      }
    }
    const Vc = new Set(["Sky Spring"]);

    function Ic(ww, dw, xw) {
      const sw = ww.split("|")[0];
      return "Air" !== dw || xw || ! function(ww) {
        const dw = ww.split("|")[0];
        return void 0 !== gd[dw] || Vc.has(dw)
      }(sw) ? null : ww
    }
    class Nc {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ww) {
        const dw = ww - this.lastTapAt >= 300;
        return this.lastTapAt = ww, dw
      }
    }
    class Pc {
      constructor() {
        this.presses = new Nc, this.predicted = null
      }
      tap(ww, dw) {
        const xw = this.presses.isNewPress(dw);
        return xw && (this.predicted = {
          station: ww,
          at: dw
        }), xw
      }
      consumeServerOpen(ww, dw) {
        const xw = this.predicted;
        return !(null === xw || xw.station !== ww || dw - xw.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class yc {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ww, dw) {
        return ww && (this.thrustAt = dw), dw - this.thrustAt < 200
      }
    }
    const Ec = [.1, .05, .1],
      fc = {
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
        blendMode: VO.b.OneOne
      };
    class Jc {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new yc, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Gb(ww, dw) {
        for (const [xw, sw] of dw.baf2JetFlames) ww.isLocalPlayer(xw) || (sw ? this.lit.add(xw) : this.lit.delete(xw))
      }
      onAfterRender(ww, dw) {
        const xw = performance.now(),
          sw = this.hold.lit(this.selfThrusting(ww, dw), xw);
        for (const [Kw, ow] of this.flames)(Kw === dw ? sw : this.lit.has(Kw)) || this.setEmitting(ow, !1), Kw === dw || ww.getPositionView(Kw) ? !ow.emitting && xw - ow.offAt >= 1300 && (ow.particles.stop(), this.flames.delete(Kw)) : (ow.particles.dispose(), this.flames.delete(Kw), this.lit.delete(Kw));
        sw && this.draw(ww, dw, dw);
        for (const Kw of this.lit) this.draw(ww, dw, Kw)
      }
      dispose() {
        for (const ww of this.flames.values()) ww.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ww, dw) {
        var xw;
        const sw = ww.getLocalPlayerMovement();
        return !!sw && (null !== (Kw = {
          option: null !== (xw = ww.getClientOption(dw, "jumpHoldThrust")) && void 0 !== xw ? xw : null,
          jumping: sw.jumpHeld,
          onGround: sw.onGround,
          alive: ww.isAlive(dw)
        }).option && Kw.option.maxUpSpeed >= 0 && Kw.jumping && !Kw.onGround && Kw.alive);
        var Kw
      }
      draw(ww, dw, xw) {
        var sw, Kw;
        const ow = this.pos;
        if (!ww.readDrawnPosition(xw, ow)) return;
        const vw = ww.readDrawnPosition(dw, this.camera) ? this.camera : ow;
        if (!((ow[0] - vw[0]) ** 2 + (ow[1] - vw[1]) ** 2 + (ow[2] - vw[2]) ** 2 < 1600) || !ww.particlesEnabled()) {
          const ww = this.flames.get(xw);
          return void(ww && this.setEmitting(ww, !1))
        }
        const Ow = null !== (sw = this.flames.get(xw)) && void 0 !== sw ? sw : this.create(ww, xw, ow),
          Ww = null !== (Kw = ww.getDrawnHeading(xw)) && void 0 !== Kw ? Kw : 0,
          Sw = this.at;
        Sw[0] = ow[0] - .35 * Math.sin(Ww), Sw[1] = ow[1] + 1.05, Sw[2] = ow[2] - .35 * Math.cos(Ww), Ow.particles.moveTo(Sw), this.setEmitting(Ow, !0)
      }
      setEmitting(ww, dw) {
        ww.emitting !== dw && (ww.emitting = dw, dw || (ww.offAt = performance.now()), ww.particles.setEmitRate(dw ? 60 : 0))
      }
      create(ww, dw, xw) {
        const sw = {
          particles: ww.createParticles(fc, {
            pos: xw,
            half: Ec
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(dw, sw), sw
      }
    }

    function pc(ww) {
      return "Reactor Frame" === Xx("reactor", ww)
    }

    function Tc(ww) {
      return Ux("reactor", ww) && !pc(ww) && (ww.startsWith("Reactor Glass") || ww.startsWith("Reactor Port"))
    }
    const Uc = "baf2Goal";
    class ic {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [EK.m.subscribe("setDirectionArrow", (ww => {
          let {
            id: dw,
            position: xw
          } = ww;
          dw === Uc && (this.goal = xw, this.checkedAt = -1 / 0)
        })), EK.m.subscribe("clearDirectionArrow", (ww => {
          let {
            id: dw
          } = ww;
          null !== dw && dw !== Uc || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ww of this.subs) EK.m.unsubscribe(ww)
      }
      sideOf(ww, dw, xw, sw) {
        const Kw = this.goal;
        if (!Kw) return 0;
        xw - this.checkedAt > 1e3 && (this.checkedAt = xw, this.open = function(ww, dw) {
          const [xw, sw, Kw] = ww.map(Math.floor);
          if (!Tc(dw(xw, sw, Kw))) return null;
          for (const [ow, vw] of [
              [1, 0],
              [0, 1]
            ]) {
            const ww = dw(xw + ow, sw, Kw + vw),
              Ow = dw(xw - ow, sw, Kw - vw);
            if (pc(Ow) && Tc(ww)) return [ow, 0, vw];
            if (pc(ww) && Tc(Ow)) return [0 - ow, 0, 0 - vw]
          }
          return null
        }(Kw, ((dw, xw, sw) => ww.blockIdToBlockName(ww.getBlockId(dw, xw, sw)))));
        const ow = this.open;
        if (!ow) return 0;
        const vw = sw(Kw);
        if (Math.abs(vw.x - dw.x) > .05 || Math.abs(vw.y - dw.y) > .05) return 0;
        const Ow = sw([Kw[0] + ow[0], Kw[1], Kw[2] + ow[2]]).x - vw.x;
        return Math.abs(Ow) < .3 ? 0 : Ow > 0 ? 1 : -1
      }
    }
    class ac {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ic, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.kD = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mV = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ww => {
          for (const dw of ww) dw.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(dw.target, dw.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.kD || this.clear()
        }, window.addEventListener("resize", this.mV)
      }
      onAfterRender(ww, dw) {
        var xw;
        this.api = ww, this.project = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.projectWorldPosToScreenPos) && void 0 !== xw ? xw : null, this.queued || this.kD || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.kD = !0;
        for (const ww of this.moved.keys()) ww.style.transform = "";
        this.moved.clear();
        for (const ww of this.sideLabels.keys()) ww.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mV)
      }
      clear() {
        for (const ow of this.moved.keys()) ow.isConnected || this.moved.delete(ow);
        for (const ow of this.sideLabels.keys()) ow.isConnected || this.sideLabels.delete(ow);
        if (0 === this.arrows.length) return;
        const ww = performance.now(),
          dw = ww - this.refreshedAt > 1e3;
        dw && (this.refreshedAt = ww, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const xw = this.trackerBox(),
          sw = this.barsBox(),
          Kw = this.toastBox(dw);
        (xw || sw || Kw) && dw && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let ow = 0; ow < this.arrows.length; ow++) {
          const dw = this.arrows[ow];
          this.labelOffsets.set(dw, this.runLabelAside(dw, ww));
          const vw = (xw ? this.shiftLeftOf(dw, xw) : 0) || this.shiftOnScreen(dw),
            Ow = Math.min(sw ? this.liftAbove(dw, sw, vw) : 0, Kw ? this.liftAbove(dw, Kw, vw) : 0),
            Ww = this.moved.get(dw);
          if (0 !== vw || 0 !== Ow) {
            const ww = 0 === Ow ? `translateX(${vw}px)` : `translate(${vw}px, ${Ow}px)`;
            Ww !== ww && (dw.style.transform = ww, this.moved.set(dw, ww))
          } else void 0 !== Ww && (dw.style.transform = "", this.moved.delete(dw))
        }
      }
      trackerBox() {
        var ww, dw;
        const xw = null !== (ww = this.tracker) && void 0 !== ww && ww.isConnected ? this.tracker : null !== (dw = this.trackers[0]) && void 0 !== dw ? dw : null;
        if (xw !== this.tracker && this.watch(xw), this.boxStale && xw) {
          var sw, Kw, ow;
          this.boxStale = !1;
          const ww = xw.closest(".NoRoom") ? null : xw.getBoundingClientRect(),
            dw = ww && ww.width > 0 ? null === (sw = this.hud) || void 0 === sw ? void 0 : sw.getBoundingClientRect() : void 0,
            vw = ww && dw ? Math.max(ww.top, dw.top) : null !== (Kw = null === ww || void 0 === ww ? void 0 : ww.top) && void 0 !== Kw ? Kw : 0,
            Ow = ww && dw ? Math.min(ww.bottom, dw.bottom) : null !== (ow = null === ww || void 0 === ww ? void 0 : ww.bottom) && void 0 !== ow ? ow : 0;
          this.box = ww && ww.width > 0 && Ow > vw ? {
            left: ww.left,
            top: vw,
            right: ww.right,
            bottom: Ow
          } : null
        }
        return xw ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ww;
          this.barsStale = !1;
          const dw = null === (ww = this.statBars[0]) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
          this.bars = dw && dw.width > 0 && dw.height > 0 ? {
            left: dw.left,
            top: dw.top,
            right: dw.right,
            bottom: dw.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ww) {
        var dw;
        const xw = null !== (dw = this.toasts[0]) && void 0 !== dw ? dw : null;
        if (xw !== this.toastEl || ww && xw) {
          this.toastEl = xw;
          const ww = null === xw || void 0 === xw ? void 0 : xw.getBoundingClientRect();
          this.toast = ww && ww.width > 0 && ww.height > 0 ? {
            left: ww.left,
            top: ww.top,
            right: ww.right,
            bottom: ww.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ww, dw, xw) {
        var sw;
        const Kw = this.anchorOf(ww);
        if (!Kw) return 0;
        const ow = Kw.x + xw + (null !== (sw = this.labelOffsets.get(ww)) && void 0 !== sw ? sw : 0),
          {
            halfWidth: vw,
            labelled: Ow
          } = this.extentOf(ww),
          Ww = Kw.y + this.em * (Ow ? 6.2 : 3);
        return Ww < dw.top - 6 || ow + vw < dw.left - 6 || ow - vw > dw.right + 6 ? 0 : dw.top - 6 - Ww
      }
      watch(ww) {
        var dw, xw;
        this.tracker && this.sizes.unobserve(this.tracker), null === (dw = this.hud) || void 0 === dw || dw.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ww, this.hud = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.closest(".Baf2QuestHud")) && void 0 !== xw ? xw : null, this.box = null, this.boxStale = !0, ww && this.sizes.observe(ww), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ww, dw) {
        var xw;
        const sw = this.anchorOf(ww);
        if (!sw) return 0;
        const {
          y: Kw
        } = sw, ow = sw.x + (null !== (xw = this.labelOffsets.get(ww)) && void 0 !== xw ? xw : 0), vw = this.em, {
          halfWidth: Ow,
          labelled: Ww
        } = this.extentOf(ww), Sw = Kw - vw, Cw = ow + Ow;
        return Kw + vw * (Ww ? 6.2 : 3) < dw.top || Sw > dw.bottom || Cw < dw.left - 6 || ow - Ow > dw.right ? 0 : Math.max(dw.left - 6 - Cw, 6 - (ow - Ow))
      }
      shiftOnScreen(ww) {
        var dw;
        const xw = this.anchorOf(ww);
        if (!xw) return 0;
        const {
          halfWidth: sw
        } = this.extentOf(ww), Kw = xw.x + (null !== (dw = this.labelOffsets.get(ww)) && void 0 !== dw ? dw : 0), ow = Kw + sw - (this.innerWidth - 6);
        return ow > 0 ? -ow : Math.max(0, 6 - (Kw - sw))
      }
      runLabelAside(ww, dw) {
        var xw;
        let sw = null;
        for (let vw = 0; vw < ww.children.length; vw++) ww.children[vw].classList.contains("DirectionArrowLabel") && (sw = ww.children[vw]);
        if (!sw) return 0;
        const Kw = ww.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ww) : null,
          ow = (Kw && this.api ? this.side.sideOf(this.api, {
            x: Kw.x / this.innerWidth * 100,
            y: Kw.y / this.innerHeight * 100
          }, dw, this.project) : 0) * this.halfWidthOf(sw);
        return ow !== (null !== (xw = this.sideLabels.get(sw)) && void 0 !== xw ? xw : 0) && (sw.style.transform = 0 === ow ? "" : `translateX(-50%) translateX(${ow}px)`, 0 === ow ? this.sideLabels.delete(sw) : this.sideLabels.set(sw, ow)), ow
      }
      extentOf(ww) {
        let dw = this.em,
          xw = !1;
        for (let sw = 0; sw < ww.children.length; sw++) {
          const Kw = ww.children[sw],
            ow = Kw.classList.contains("DirectionArrowLabel");
          xw ||= ow, (ow || Kw.classList.contains("DirectionArrowDistance")) && (dw = Math.max(dw, this.halfWidthOf(Kw)))
        }
        return {
          halfWidth: dw,
          labelled: xw
        }
      }
      halfWidthOf(ww) {
        let dw = this.halfWidths.get(ww);
        return void 0 === dw && (dw = ww.offsetWidth / 2, this.halfWidths.set(ww, dw), this.sizes.observe(ww), this.labels.add(ww)), dw
      }
      forgetGoneLabels() {
        for (const ww of this.labels) ww.isConnected || (this.sizes.unobserve(ww), this.halfWidths.delete(ww), this.labels.delete(ww))
      }
      anchorOf(ww) {
        const dw = ww.style.translate,
          xw = this.anchors.get(ww);
        if (xw && xw.translate === dw && xw.innerWidth === this.innerWidth && xw.innerHeight === this.innerHeight) return xw;
        const sw = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(dw);
        if (!sw) return null;
        const Kw = {
          translate: dw,
          x: parseFloat(sw[1]) / 100 * this.innerWidth,
          y: parseFloat(sw[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ww, Kw), Kw
      }
    }
    const Ac = "Baf2ArrowText";

    function jc(ww, dw) {
      const xw = ww.rows.find((ww => ww.current));
      return Uw(ww.tutorial) && null !== xw && void 0 !== xw && xw.item && qK(xw) && fw(xw.item).includes(dw) ? xw.item : null
    }
    const hc = new class {
      constructor(ww) {
        this.select = ww, this.picks = new Map
      }
      open(ww, dw, xw) {
        const sw = jc(dw, ww);
        null !== sw && this.QD(ww, sw, xw)
      }
      follow(ww, dw) {
        if (Ow())
          for (const [xw, {
              item: sw,
              had: Kw
            }] of this.picks) {
            const ow = jc(ww, xw);
            ow !== sw && (null !== ow && dw(sw) > Kw ? this.QD(xw, ow, dw) : this.picks.delete(xw))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      QD(ww, dw, xw) {
        this.picks.set(ww, {
          item: dw,
          had: xw(dw)
        }), this.select(ww, dw)
      }
    }(fK.q);

    function qc(ww) {
      return dw => {
        let xw = 0;
        for (const sw of ww.getInventoryItems())(null === sw || void 0 === sw ? void 0 : sw.name) === dw && (xw += null === sw.amount ? 1 : Math.max(sw.amount, 0));
        return xw
      }
    }

    function uc(ww, dw, xw, sw) {
      var Kw;
      ww.getClientOption(dw, "canCraft") && "inventory" !== (null === (Kw = bK.f.topDialog()) || void 0 === Kw ? void 0 : Kw.menu) && (hc.open(xw, sw.get(), qc(ww)), bK.f.toggleDialog("inventory", xw))
    }
    let rc = null,
      lc = !1;

    function kc(ww) {
      const dw = (0, Do.b)();
      ww === rc && dw === lc || (rc = ww, lc = dw, (0, fK.r)(function(ww, dw) {
        const xw = new Map;
        for (let sw = ww + 1; sw <= Kw.length; sw++) {
          const Kw = jo(sw, ww, dw);
          if (Kw)
            for (const dw of Mw(sw).unlocks) xw.set(dw, {
              ...Kw,
              stepsAway: sw - ww
            })
        }
        return xw
      }(ww, dw)))
    }

    function Qc() {
      return (0, fK.t)(Ao(Object.keys(Ew), po)), () => {
        (0, fK.t)([])
      }
    }

    function Rc(ww, dw, xw) {
      var sw, Kw;
      const ow = ww.getTargetedBlock();
      if (!ow || ! function(ww, dw, xw) {
          if ("Chest" !== dw) return !1;
          const sw = ww.split("|")[0];
          if (!xx(sw) || 0 === yd[sw].outputSlots.length) return !1;
          const Kw = vt(ww);
          return xw[0] === Kw[0] && xw[1] === Kw[1] && xw[2] === Kw[2]
        }(xw, null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name, ow.normal)) return !1;
      const [vw, Ow, Ww] = ow.LJ, Sw = ww.getBlockId(vw, Ow, Ww);
      return 0 === Sw || !0 === (null === (Kw = pw.m[Sw]) || void 0 === Kw ? void 0 : Kw.canBePlacedOver)
    }
    var zc = xw(14125);
    const ec = new Set(Wx.e);
    class Gc {
      constructor(ww) {
        this.toasts = ww, this.lastAt = -1 / 0
      }
      onAltAction(ww, dw, xw) {
        const sw = ww.getTargetedBlock();
        if (!sw || function(ww) {
            const dw = ww.split("|")[0];
            return xx(dw) || null !== ts(dw) || Pw(dw) || Wx.e.includes(dw)
          }(xw) && !ec.has(xw.split("|")[0])) return;
        const Kw = ww.Lk(dw);
        if (!Kw || !ec.has(Kw.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const ow = Kw.typeObj.id,
          [vw, Ow, Ww] = sw.LJ,
          Sw = ww.getBlockId(vw, Ow, Ww),
          Cw = pw.m[Sw];
        (0 === Sw || null !== Cw && void 0 !== Cw && Cw.eb || null !== Cw && void 0 !== Cw && Cw.canBePlacedOver) && ww.isSolidToPlayerBlockId(ow) && ww.canModifyBlockAt(vw, Ow, Ww) && ww.Idw(vw, Ow, Ww, ow) && !ww.Idw(vw, Ow, Ww, ow, dw) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Rw.Wc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Rw.w.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Fc {
      constructor(ww) {
        this.show = ww, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ww, dw, xw) {
        var sw;
        if (!dw) return this.started = null, void this.gatedThisHold.clear();
        if (!ww) return void(this.started = null);
        const Kw = `${ww.x},${ww.y},${ww.z},${ww.held}`;
        if (Kw === this.started) return;
        this.started = Kw;
        const ow = ps(ww.y) ? Qt(ww.block, ww.held, ww.level) : null;
        if (null === ow || this.gatedThisHold.has(Kw)) return;
        this.gatedThisHold.add(Kw);
        const vw = ww.block.split("|")[0];
        xw - (null !== (sw = this.hintedAt.get(vw)) && void 0 !== sw ? sw : -1 / 0) < 5e3 || (this.hintedAt.set(vw, xw), this.show({
          baf2ToastText: Rt(ow, ww.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Zc = xw(30);

    function Xc(ww, dw) {
      const xw = [...ww.baf2CoreBankPaused];
      for (const [Kw] of ww.baf2CoreBanked) xw.push(Kw);
      for (const vw of Kw) {
        for (const {
            item: ww
          }
          of vw.cost) xw.push(ww);
        for (const ww of vw.newDeposits) xw.push(ww.block);
        for (const ww of vw.unlocks) xw.push(ww, Jw(ww));
        vw.reward && xw.push(vw.reward);
        for (const {
            item: ww
          }
          of null !== (sw = null === (ow = vw.charge) || void 0 === ow ? void 0 : ow.items) && void 0 !== sw ? sw : []) {
          var sw, ow;
          xw.push(ww)
        }
      }
      return {
        message: ww,
        itemNames: dw([...new Set(xw)])
      }
    }
    const Bc = "baf2MultiblockGuide";
    const Lc = new Map;
    const gc = function(ww, dw, xw, Kw) {
      let {
        localPlayerId: ow
      } = Kw;
      const vw = new xO,
        Ow = new rb,
        Sw = new Gb,
        Cw = new zb(Sw),
        Hw = (ww, dw) => {
          dw ? Cw.observe(ww) : Cw.unobserve(ww)
        },
        bw = new Rb,
        mw = new Zb(Hw),
        Dw = ww => mw.covers(ww),
        Yw = new Ym;
      let tw;
      const Mw = new Pv(((ww, dw) => {
          tw.sendMessageToServer(ww, dw)
        })),
        nw = () => {
          Mw.send("baf2QuestBookRequest", null)
        },
        Iw = ww => {
          Mw.send(iw, ww)
        },
        Nw = ww => function(ww, dw, xw) {
          const sw = {};
          for (const Kw of xw) {
            let xw = Lc.get(Kw);
            void 0 === xw && (xw = ww.getItemStat(dw, Kw, "displayName"), Lc.set(Kw, xw)), sw[Kw] = xw
          }
          return sw
        }(tw, ow, ww),
        yw = new iK(nw),
        Ew = new Um((() => CK.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        fw = new WC(Mw, yw, Ew),
        Jw = new qm,
        Tw = new Gc(Ew),
        Uw = new Fc((ww => {
          Ew.show(ww, ww.baf2ToastMs)
        })),
        Aw = new Gm(Hw),
        jw = new Yt(Aw),
        hw = new Yv,
        qw = new rt,
        uw = new lv,
        rw = new wD({
          read: () => !1 !== Zc.k.getItem(Bc),
          write: ww => {
            Zc.k.setItem(Bc, ww)
          }
        }),
        lw = new yD(rw),
        kw = new JD(rw),
        Qw = new ZD(rw, (ww => function(ww, dw) {
          const xw = uO(dw.w, dw.h, dw.d),
            sw = new Uint8Array(xw);
          for (let Kw = 0; Kw < xw; Kw++) {
            const xw = nD(ww, zx(dw, Zx(dw, Kw)));
            sw[Kw] = null === xw ? 0 : AO(xw)
          }
          return sw
        }(tw, ww)), Iw),
        ew = new XD(rw, Iw),
        Gw = new GD,
        Fw = (ww, dw) => {
          let [xw, sw, Kw] = ww;
          Gw.answered(dw) || Ew.show({
            baf2ToastText: [(0, Rw.Wc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: xw,
                h: sw,
                d: Kw
              }
            }, Rw.w.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Qw.onSizeNotTaken(Fw), ew.onSizeNotTaken(Fw);
      const Zw = new wY,
        Xw = new aY(rw),
        gw = new jY,
        wd = new GY(gw),
        dd = new Kt,
        sd = new tt,
        Kd = new ft(sd),
        od = new ut(sd),
        Wd = sd.lookSource(),
        Sd = new wc({
          handles: ww => Wd.handles(ww) || ww === zw,
          line: (ww, dw) => ww === zw ? function(ww, dw, xw) {
            var sw;
            const Kw = Lw(null === (sw = dw.at(xw)) || void 0 === sw ? void 0 : sw.item);
            return null === Kw ? {
              key: `${Bt}lookFarmEmpty`
            } : {
              key: ww.blockIdToBlockName(ww.getBlockId(xw[0], xw[1], xw[2])).endsWith("|Running") ? `${Bt}lookFarmRunning` : `${Bt}lookFarmWaiting`,
              keys: {
                mob: Bw(Kw)
              }
            }
          }(tw, Aw, dw) : Wd.line(ww, dw),
          version: () => Wd.version() + Aw.version()
        }, (ww => TD(rw.all(), ww, (ww => nD(tw, ww)))), (() => yw.get().tier)),
        Cd = new cY,
        Hd = new mc,
        md = new nc,
        Dd = nc.blade(),
        Yd = new Jc,
        td = new lm,
        cd = new ac,
        nd = new Pc,
        Vd = new Nc;
      let Id = -1 / 0,
        Nd = -1 / 0,
        Pd = -1 / 0;
      const Ed = () => {
          Mw.send(xd, {
            baf2IslandsAction: "close"
          }), Pd = Date.now()
        },
        fd = [];

      function Jd(ww) {
        var dw, xw, sw, Kw, ow, vw, Ww;
        "core" === (null === (dw = Ow.get()) || void 0 === dw ? void 0 : dw.kind) && "core" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Mw.send(Vw, {
          baf2CoreAction: "close"
        }), "power" === (null === (xw = Ow.get()) || void 0 === xw ? void 0 : xw.kind) && "power" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Mw.send("baf2PowerClose", null), "water" === (null === (sw = Ow.get()) || void 0 === sw ? void 0 : sw.kind) && "water" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Mw.send(vd.J, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Kw = Ow.get()) || void 0 === Kw ? void 0 : Kw.kind) && "terminal" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Mw.send(Od, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (ow = Ow.get()) || void 0 === ow ? void 0 : ow.kind) && "islands" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Ed();
        const Sw = sd.getStatus();
        "collider" === (null === (vw = Ow.get()) || void 0 === vw ? void 0 : vw.kind) && "collider" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Sw && Mw.send(bd, {
          baf2ColAt: Sw.baf2ColAt,
          baf2ColAction: "close"
        });
        const Cw = ww => "reactor" === ww || "battery" === ww;
        if (Cw(null === (Ww = Ow.get()) || void 0 === Ww ? void 0 : Ww.kind) && !Cw(null === ww || void 0 === ww ? void 0 : ww.kind)) {
          var Hw, bw, mw;
          const ww = "reactor" === (null === (Hw = Ow.get()) || void 0 === Hw ? void 0 : Hw.kind) ? null === (bw = Qw.get()) || void 0 === bw ? void 0 : bw.status.baf2RxAt : null === (mw = ew.get()) || void 0 === mw ? void 0 : mw.status.baf2BatAt;
          ww && Iw(aw(ww, "close"))
        }
        "quests" === (null === ww || void 0 === ww ? void 0 : ww.kind) && nw(), Ow.set(ww), null === ww && Jw.release()
      }

      function pd() {
        (0, SK.m)(), Jd(null)
      }
      let Td = new Set,
        Ud = !1;
      const Ad = {
        onCreate: ww => {
          tw = ww, tw.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const dw of Md) {
            const ww = yd[dw].inputSlots ? cO(vw) : DO(dw, vw, hw, Mw);
            fd.push((0, OK.h)(dw, ww))
          }
          fd.push((0, SK.O)((0, sw.createElement)(sw.Fragment, null, (0, sw.createElement)(Lb, {
            controller: mw
          }), (0, sw.createElement)(Xm, {
            store: Aw
          }), (0, sw.createElement)(sc, {
            store: Sd
          }), (0, sw.createElement)(pm, {
            store: yw
          }), (0, sw.createElement)(jm, {
            store: Ew
          }), (0, sw.createElement)(um, {
            store: Jw
          }), (0, sw.createElement)(Qm, {
            store: td
          }), (0, sw.createElement)(gD, {
            store: Zw
          }), (0, sw.createElement)(hY, {
            store: gw
          })), {
            content: (0, sw.createElement)(lb, {
              requests: Mw,
              store: Ow,
              power: hw,
              water: uw,
              reactor: Qw,
              battery: ew,
              collider: sd,
              terminal: qw,
              quests: yw,
              tutorial: fw,
              close: SK.n,
              leave: () => {
                Jw.dropHeld(), (0, SK.m)()
              },
              askIslands: () => {
                Pd = -1 / 0, Id = Date.now(), Mw.send(xd, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, SK.m)(), bK.f.openPage(Kx.r.SOCIAL)
              },
              showCore: ww => {
                Jd({
                  kind: "core",
                  core: ww
                }), Mw.send(Vw, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Jd(null)
            }
          })), fd.push((0, WK.r)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Jd({
                kind: "quests"
              }), (0, SK.B)()
            }
          })), fd.push(function(ww, dw) {
            let xw = null,
              sw = () => {};
            const Kw = dw => {
              var Kw;
              let {
                tutorial: ow,
                tutorialKnown: vw
              } = dw;
              (null === (Kw = xw) || void 0 === Kw ? void 0 : Kw.tutorial) === ow && xw.tutorialKnown === vw || (xw = {
                tutorial: ow,
                tutorialKnown: vw
              }, sw = (0, WK.r)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: vC[ow],
                icon: {
                  kind: "icon",
                  name: oC[ow]
                },
                iconOnly: !0,
                disabled: !vw,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ww.next()
                }
              }))
            };
            Kw(dw.get());
            const ow = EK.m.subscribe(pK, Kw);
            return () => {
              EK.m.unsubscribe(ow), sw()
            }
          }(fw, yw)), Ud = !1, fd.push((0, Do.g)((() => {
            null !== rc && kc(rc)
          }))), fd.push(Qc()), fd.push(GK()), fd.push(function(ww) {
            const dw = qc(ww),
              xw = EK.m.subscribe(pK, (ww => {
                hc.follow(ww, dw)
              }));
            return () => {
              EK.m.unsubscribe(xw), hc.clear()
            }
          }(tw)), fd.push(function() {
            const ww = document.documentElement,
              dw = (0, cm.c)(".InvenBodyRight", [], (() => {
                const dw = document.querySelector(".InvenBodyRight");
                dw && ww.style.setProperty("--baf2-backpack-width", `${dw.offsetWidth}px`)
              }));
            return () => {
              dw(), ww.style.removeProperty("--baf2-backpack-width")
            }
          }()), fd.push(function() {
            const ww = document.documentElement;
            return ww.classList.add(Ac), () => {
              ww.classList.remove(Ac)
            }
          }()), fd.push((() => {
            Cw.dispose(), Sw.dispose()
          })), Yw.start(tw), fd.push((() => {
            Yw.dispose(), Yd.dispose(), jw.dispose()
          }))
        },
        onClose: () => {
          (0, fK.s)([]), zK = null, RK = new Set, rc = null, (0, fK.r)(new Map), Lc.clear();
          for (const ww of fd) ww();
          yw.dispose(), Sd.dispose(), Ew.dispose(), Jw.dispose(), Cd.dispose(), Hd.dispose(tw), lw.dispose(tw), kw.dispose(tw), Xw.dispose(tw), wd.dispose(tw), gw.dispose(), dd.dispose(), rw.dispose(), Qw.dispose(), ew.dispose(), Zw.dispose(), md.dispose(), Dd.dispose(), td.dispose(), Kd.dispose(tw), od.dispose(tw), sd.dispose(), cd.dispose()
        },
        onAfterRender: (ww, dw) => {
          var xw, sw, Kw;
          try {
            Yw.onAfterRender(dw)
          } catch (Sw) {
            console.error("Error drawing BAF2 belt items", Sw)
          }
          try {
            Yd.onAfterRender(tw, ow)
          } catch (Sw) {
            console.error("Error drawing BAF2 jet flames", Sw)
          }
          Ud || (Ud = !0, Mw.send("baf2ClientReady", null));
          const vw = tw.getPositionView(ow);
          mw.onAfterRender(dw, vw, bw), Aw.onAfterRender(dw, vw, bw, Dw), Cw.run(bw), Cd.onAfterRender(tw, vw), Hd.onAfterRender(tw, vw), jw.onAfterRender(tw, vw), lw.onAfterRender(tw, vw), kw.onAfterRender(tw, ow, vw), Xw.onAfterRender(tw, ow, vw), wd.onAfterRender(tw, ow), dd.onAfterRender(tw, vw), yw.onPlayerY(vw[1]), Kd.onAfterRender(tw), od.onAfterRender(tw, ow, vw);
          const Ww = tw.getTargetedBlock();
          Sd.onAfterRender(tw, ow, null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.jR) && void 0 !== xw ? xw : 0, null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.position) && void 0 !== sw ? sw : null), cd.onAfterRender(tw, dw), Uw.onMining(function(ww, dw) {
            var xw, sw;
            const Kw = ww.getMiningBlock();
            if (!Kw) return null;
            const ow = (0, pw.j)(ww.getBlockId(Kw[0], Kw[1], Kw[2])),
              vw = null !== (xw = null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null,
              Ow = ww.getItemStat(dw, ow.split("|")[0], "harvestLevel");
            return {
              block: ow,
              x: Kw[0],
              y: Kw[1],
              z: Kw[2],
              held: vw,
              level: Ow
            }
          }(tw, ow), tw.isMining(), performance.now()), "dropMap" === (null === (Kw = Ow.get()) || void 0 === Kw ? void 0 : Kw.kind) && ps(vw[1]) && pd()
        },
        onPlayerChangeBlock: (ww, dw, xw, sw, Kw, vw) => {
          ww === ow && function(ww, dw, xw, sw, Kw, ow, vw) {
            const Ow = Ic(ow, vw, ww.isPlayerCrouching(dw));
            if (null === Ow) return;
            if (ww.Lb(xw, sw, Kw, Ow), !ww.getClientOption(dw, "canPickUpItems")) return;
            const Ww = gd[Ow.split("|")[0]];
            var Sw, Cw, Hw;
            void 0 !== Ww && (Sw = ww.getInventoryItems(), Cw = Ww, Hw = dD.f.maxItemStackSize, ww.getInventoryFreeSlotCount(dw) > 0 || Sw.some((ww => null !== ww && ww.name === Cw && null !== ww.amount && ww.amount < Hw))) && ww.playSound(dw, (0, zc.g)("pickUp"), .5, 1)
          }(tw, ww, dw, xw, sw, Kw, vw)
        },
        onPlayerAltAction: (ww, dw, xw, sw, Kw) => {
          var vw, Ow;
          if (!tw.getClientOption(ow, "canPickUpItems")) return;
          const Ww = null !== (vw = null === (Ow = tw.Lk(ow)) || void 0 === Ow ? void 0 : Ow.name) && void 0 !== vw ? vw : null,
            Sw = function(ww, dw) {
              const xw = ww.split("|")[0];
              return Pw(xw) && dw !== Ls && "Sky Pack" !== dw ? xw : null
            }(Kw, Ww);
          if (null !== Sw) return void(nd.tap(Sw, performance.now()) && uc(tw, ow, Sw, yw));
          if (!As(Ww)) return;
          const Cw = Vd.isNewPress(performance.now()),
            Hw = function(ww, dw, xw) {
              return !As(dw) || xw ? null : zs(ww)
            }(Kw, Ww, tw.isPlayerCrouching(ow));
          null !== Hw && Cw && tw.Lb(dw, xw, sw, Hw)
        },
        onPlayerAttemptAltAction: (ww, dw, xw, sw, Kw) => {
          if (function(ww, dw, xw, sw, Kw) {
              "Workbench" === sw.split("|")[0] && ww.getClientOption(xw, "canCraft") && (hc.open("Workbench", Kw.get(), qc(ww)), dw.send("baf2WorkbenchOpened", null))
            }(tw, Mw, ow, Kw, yw), Rc(tw, ow, Kw)) return "preventAction";
          Tw.onAltAction(tw, ow, Kw)
        },
        onReceivedMessageFromServer: (ww, dw) => {
          if ("baf2MachineStatus" === ww) {
            var xw, sw, Kw, Sw, Cw, Hw, bw, Dw, nw, Vw, Iw, Pw, fw, pw, Tw, Uw;
            const ww = dw,
              ow = ww.baf2MachineTaught;
            vw.set(ww.baf2MachinePos, {
              status: ww.baf2MachineStatus,
              power: null !== (xw = ww.baf2MachinePower) && void 0 !== xw ? xw : null,
              opLeftMs: null !== (sw = ww.baf2MachineOpLeftMs) && void 0 !== sw ? sw : null,
              dug: ww.baf2MachineYield ? {
                item: ww.baf2MachineYield,
                name: Nw([ww.baf2MachineYield])[ww.baf2MachineYield]
              } : null,
              powerCap: null !== (Kw = ww.baf2MachinePowerCap) && void 0 !== Kw ? Kw : null,
              powerRates: null !== (Sw = ww.baf2MachinePowerRates) && void 0 !== Sw ? Sw : null,
              coupled: !0 === ww.baf2MachineCoupled,
              couplerLevel: null !== (Cw = ww.baf2MachineCoupler) && void 0 !== Cw ? Cw : 1,
              taught: ow,
              taughtName: ow ? Nw([ow])[ow] : null,
              tier: null !== (Hw = ww.baf2MachineTier) && void 0 !== Hw ? Hw : null,
              input: null !== (bw = ww.baf2MachineInput) && void 0 !== bw ? bw : null,
              inertCoupler: null !== (Dw = ww.baf2MachineInertCoupler) && void 0 !== Dw ? Dw : null,
              inputShort: null !== (nw = ww.baf2MachineInputShort) && void 0 !== nw ? nw : null,
              field: null !== (Vw = ww.baf2MachineField) && void 0 !== Vw ? Vw : null,
              noSeeds: !0 === ww.baf2MachineNoSeeds,
              fuelFed: !0 === ww.baf2MachineFuelFed,
              fuelFeeds: !0 === ww.baf2MachineFuelFeeds,
              coreFull: !0 === ww.baf2MachineCoreFull,
              waterUnpowered: !0 === ww.baf2MachineWaterUnpowered,
              powerShort: !0 === ww.baf2MachinePowerShort,
              powerWait: !0 === ww.baf2MachinePowerWait,
              reactorPowered: !0 === ww.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Iw = ww.baf2MachineFuelLeftMs) && void 0 !== Iw ? Iw : null,
              burning: null !== (Pw = ww.baf2MachineBurning) && void 0 !== Pw ? Pw : null,
              fuelKeep: null !== (fw = ww.baf2MachineFuelKeep) && void 0 !== fw ? fw : null,
              water: null !== (pw = ww.baf2MachineWater) && void 0 !== pw ? pw : null,
              farm: null !== (Tw = ww.baf2MachineFarm) && void 0 !== Tw ? Tw : null,
              cryo: null !== (Uw = ww.baf2MachineCryo) && void 0 !== Uw ? Uw : null
            })
          } else if ("baf2StationOpen" === ww) {
            const ww = dw.baf2Station;
            nd.consumeServerOpen(ww, performance.now()) || uc(tw, ow, ww, yw)
          } else if ("baf2Power" === ww) {
            const ww = dw;
            hw.set(ww), ww.baf2PowerOpen && (Jd({
              kind: "power"
            }), (0, SK.B)())
          } else if (ww === vd.F) {
            const ww = dw;
            uw.set(ww), ww.baf2WaterOpen && (Jd({
              kind: "water"
            }), (0, SK.B)())
          } else if ("baf2RxPlans" === ww) {
            var iw, aw, jw;
            const ww = dw;
            rw.Gb(ww);
            const xw = new Set(ww.baf2RxPlanList.map((ww => {
              let [dw, xw, sw] = ww;
              return `${dw},${xw},${sw}`
            })));
            Zw.retain(xw);
            const sw = null === (iw = Ow.get()) || void 0 === iw ? void 0 : iw.kind,
              Kw = "reactor" === sw ? null === (aw = Qw.get()) || void 0 === aw ? void 0 : aw.status.baf2RxAt : "battery" === sw ? null === (jw = ew.get()) || void 0 === jw ? void 0 : jw.status.baf2BatAt : void 0;
            Kw && Td.has(Kw.join(",")) && !xw.has(Kw.join(",")) && pd(), Td = xw
          } else if ("baf2RxStatus" === ww) {
            const ww = dw;
            Qw.set(ww), ww.baf2RxOpen && (Jd({
              kind: "reactor"
            }), (0, SK.B)())
          } else if ("baf2BatStatus" === ww) {
            const ww = dw;
            ew.set(ww), ww.baf2BatOpen && (Jd({
              kind: "battery"
            }), (0, SK.B)())
          } else if ("baf2RxAlarm" === ww) Zw.Gb(dw);
          else if ("baf2Bomb" === ww) gw.Gb(dw, tw.getPositionView(ow));
          else if ("baf2Fallout" === ww) dd.Gb(dw);
          else if ("baf2ColBeams" === ww) sd.onBeams(dw);
          else if ("baf2ColStatus" === ww) {
            const ww = dw;
            var lw, kw;
            if (sd.onStatus(ww), ww.baf2ColOpen) sd.onOpen(null !== (lw = null === (kw = tw.Lk(ow)) || void 0 === kw ? void 0 : kw.name) && void 0 !== lw ? lw : null), Jd({
              kind: "collider"
            }), (0, SK.B)()
          } else if ("baf2Terminal" === ww) {
            const ww = dw;
            var Rw;
            if (qw.apply(ww)) ww.baf2TermReset && (Jd({
              kind: "terminal"
            }), (0, SK.B)());
            else "terminal" === (null === (Rw = Ow.get()) || void 0 === Rw ? void 0 : Rw.kind) && (Ow.set(null), (0, SK.m)())
          } else if ("baf2Core" === ww) {
            var zw;
            const ww = dw;
            if (Ww(!0 === ww.baf2CoreNuclear), function(ww, dw) {
                return "core" === (null === ww || void 0 === ww ? void 0 : ww.kind) && dw.baf2CoreTier > ww.core.message.baf2CoreTier
              }(Ow.get(), ww)) return void(0, SK.m)();
            if (ww.baf2CoreRefresh && "core" !== (null === (zw = Ow.get()) || void 0 === zw ? void 0 : zw.kind)) return;
            Jd({
              kind: "core",
              core: Xc(ww, Nw)
            }), ww.baf2CoreRefresh || (0, SK.B)()
          } else if ("baf2WrenchUndo" === ww) {
            const {
              baf2WrenchPos: ww,
              baf2WrenchBlock: xw
            } = dw;
            tw.Lb(ww[0], ww[1], ww[2], xw)
          } else if ("baf2Toast" === ww) {
            const ww = dw;
            Gw.heard(performance.now(), ww.baf2ToastMs), Ew.show(ww)
          } else if ("baf2Area" === ww) Jw.arrive(dw, null !== Ow.get());
          else if ("baf2Quest" === ww) {
            const ww = dw;
            Ww(!0 === ww.baf2QuestNuclear), yw.set(ww, function(ww, dw) {
              var xw, sw, Kw, ow, vw;
              const Ow = [];
              for (const [, , Cw, , , , , , Hw, bw] of ww.baf2QuestSteps) null !== Cw && Ow.push(Cw), Ow.push(...null !== Hw && void 0 !== Hw ? Hw : [], ...null !== bw && void 0 !== bw ? bw : []);
              ww.baf2QuestReward && Ow.push(ww.baf2QuestReward);
              const Ww = null === (xw = ww.baf2QuestSide) || void 0 === xw ? void 0 : xw[2][2];
              Ww && Ow.push(Ww), Ow.push(...null !== (sw = null === (Kw = ww.baf2QuestSide) || void 0 === Kw ? void 0 : Kw[2][8]) && void 0 !== sw ? sw : [], ...null !== (ow = null === (vw = ww.baf2QuestSide) || void 0 === vw ? void 0 : vw[2][9]) && void 0 !== ow ? ow : []);
              for (const [Cw] of null !== (Sw = ww.baf2QuestAlso) && void 0 !== Sw ? Sw : []) {
                var Sw;
                Ow.push(Cw)
              }
              return dw(Ow)
            }(ww, Nw)), kc(ww.baf2QuestTier)
          } else if ("baf2Route" === ww) ! function(ww, dw) {
            let {
              baf2RouteCells: xw,
              baf2RouteInto: sw
            } = dw;
            0 !== xw.length && sw ? ww.setRouteChevrons({
              cells: xw.map(((ww, dw) => {
                const [Kw, , ow] = function(ww, dw, xw) {
                  const sw = xw + 1 < ww.length ? ww[xw + 1] : dw;
                  return [sw[0] - ww[xw][0], 0, sw[2] - ww[xw][2]]
                }(xw, sw, dw);
                return {
                  pos: ww,
                  way: [Kw, ow]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ww.setRouteChevrons(null)
          }(tw, dw);
          else if ("baf2QuestBook" === ww) yw.setBook(dw);
          else if ("baf2Stalls" === ww) mw.set(dw.baf2StallCells);
          else if (ww === Wx.q) Yw.onMoves(dw);
          else if (ww === Wx.j) Yw.onLines(dw);
          else if ("baf2Labels" === ww) Aw.Gb(dw);
          else if ("baf2DropMap" === ww) Jd({
            kind: "dropMap",
            dropMap: dw
          }), (0, SK.B)();
          else if ("baf2Islands" === ww) {
            var Fw, Xw;
            const ww = dw;
            if (Mw.syncIslandEdits(ww.baf2IslandsAnswered), !ww.baf2IslandsOpen && "islands" !== (null === (Fw = Ow.get()) || void 0 === Fw ? void 0 : Fw.kind)) return;
            if (ww.baf2IslandsOpen) {
              var Bw, Lw;
              const dw = bK.f.stack(),
                xw = "other" !== (Hd = {
                  askedAtMs: Id,
                  reaskedAtMs: Nd,
                  nowMs: Date.now(),
                  panel: null !== (Bw = null === (Lw = Ow.get()) || void 0 === Lw ? void 0 : Lw.kind) && void 0 !== Bw ? Bw : null,
                  inGameMenu: (0, mK.C)(dw),
                  everythingMenu: (0, mK.r)(dw, Kx.r.SHOP) ? "shop" : (0, mK.j)(dw) ? "other" : null,
                  focusInvite: void 0 !== ww.baf2IslandsFocusInvite
                }).everythingMenu && (!!Hd.focusInvite || "islands" === Hd.panel && "clientGame" === Hd.inGameMenu || !(Hd.nowMs - Hd.reaskedAtMs < JK.b) && (Hd.nowMs - Hd.askedAtMs < JK.b ? "core" === Hd.panel && "clientGame" === Hd.inGameMenu && null === Hd.everythingMenu : "shop" === Hd.everythingMenu || null === Hd.inGameMenu));
              if (Id = -1 / 0, Nd = -1 / 0, !xw) return void Ed()
            }
            const xw = (Od = ww.baf2IslandsOpen, Wd = "islands" === (null === (Xw = Ow.get()) || void 0 === Xw ? void 0 : Xw.kind), Sd = Pd, Cd = Date.now(), Od && !Wd && Cd - Sd < JK.b);
            var wd;
            if (Jd({
                kind: "islands",
                islands: ww,
                arrivedAtMs: Date.now(),
                backToCore: YS(Ow.get())
              }), xw && (Pd = -1 / 0, Nd = Date.now(), Mw.send(xd, {
                baf2IslandsAction: "open"
              })), ww.baf2IslandsOpen) "clientGame" !== (null === (wd = bK.f.topDialog()) || void 0 === wd ? void 0 : wd.menu) && (0, HK.i)(), (0, SK.B)()
          } else if ("baf2CoopTransfer" === ww) {
            var Kd;
            const ww = dw;
            ww.baf2TransferOn ? (Jd({
              kind: "transfer",
              transfer: ww,
              arrivedAtMs: Date.now()
            }), (0, SK.B)()) : "transfer" === (null === (Kd = Ow.get()) || void 0 === Kd ? void 0 : Kd.kind) && (0, SK.m)()
          } else if ("baf2IslandLeft" === ww) {
            var od;
            Jw.dropHeld(), null !== Ow.get() && pd(), "inventory" === (null === (od = bK.f.topDialog()) || void 0 === od ? void 0 : od.menu) && (0, HK.i)()
          } else "baf2Arc" === ww ? md.Gb(tw, dw) : "baf2Blade" === ww ? Dd.onBlade(tw, dw) : "baf2JetFlame" === ww ? Yd.Gb(tw, dw) : "baf2GearPower" === ww && td.Gb(dw);
          var Od, Wd, Sd, Cd, Hd
        }
      };
      return Ad
    }
  },
  65774: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      h: () => Ow
    });
    var sw = xw(161),
      Kw = xw(39904),
      ow = xw(6864);

    function vw(ww) {
      const dw = (0, ow.d)(ww);
      return (0, sw.Jb)(ww, void 0 === dw ? void 0 : (0, Kw.displayNameOf)(dw))
    }

    function Ow(ww, dw) {
      return ww(vw(dw))
    }
  },
  65810: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      const sw = new Set,
        Kw = new ResizeObserver(xw),
        ow = () => {
          const dw = new Set(document.querySelectorAll(ww));
          let ow = !1;
          for (const ww of sw) dw.has(ww) || (Kw.unobserve(ww), sw.delete(ww), ow = !0);
          for (const ww of dw) sw.has(ww) || (Kw.observe(ww), vw.observe(ww, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), sw.add(ww));
          ow && xw()
        },
        vw = new MutationObserver((dw => {
          dw.some((ww => "attributes" === ww.type)) && xw(), dw.some((dw => function(ww, dw, xw) {
            if ("childList" !== ww.type) return !1;
            for (const sw of ww.addedNodes)
              if (sw instanceof Element && (sw.matches(dw) || sw.querySelector(dw))) return !0;
            for (const sw of ww.removedNodes)
              if (sw instanceof Element)
                for (const ww of xw)
                  if (sw.contains(ww)) return !0;
            return !1
          }(dw, ww, sw))) && ow()
        }));
      vw.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ow of dw) Kw.observe(Ow);
      return window.addEventListener("resize", xw), ow(), xw(), () => {
        Kw.disconnect(), vw.disconnect(), window.removeEventListener("resize", xw)
      }
    }
    xw.d(dw, {
      c: () => sw
    })
  },
  65776: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      c: () => Ow,
      g: () => vw
    });
    var sw = xw(1201);
    const Kw = "(max-height: 420px), (max-width: 650px)";

    function ow() {
      return (0, sw.b)(Kw)
    }

    function vw(ww) {
      return (0, sw.g)(Kw, ww)
    }

    function Ow() {
      return (0, sw.d)(Kw)
    }
  },
  65816: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw
    });
    var sw = xw(952),
      Kw = xw(54730);
    const ow = 1.2,
      vw = {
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
        XS: .5,
        nxw: !1
      },
      Ow = {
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
        XS: .5,
        nxw: !1
      },
      Ww = {
        physicsBodyDimensions: {
          width: sw.f.jD,
          height: sw.f.hD
        },
        hitBoxDimensions: {
          width: sw.f.jD + .4,
          height: sw.f.hD + .6
        },
        eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
        rideHeight: sw.f.hD - .3,
        XS: .5,
        nxw: !1
      },
      Sw = {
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
        XS: .5,
        nxw: !1
      },
      Cw = {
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
        XS: .5,
        nxw: !1
      },
      Hw = {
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
        XS: .5,
        nxw: !1
      },
      bw = {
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
        XS: .5,
        nxw: !1
      },
      mw = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: Kw.b.XS,
          nxw: !0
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        Camel: {
          modelScale: ow,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Cave Golem": vw,
        "Draugr Zombie": {
          ...Ww,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ww,
        "Frost Golem": vw,
        "Frost Zombie": {
          ...Ww,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ww,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          XS: .5,
          nxw: !1
        },
        Wolf: Sw,
        Bear: Cw,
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
          XS: .5,
          nxw: !1
        },
        Stag: Hw,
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
          XS: .5,
          nxw: !1
        },
        Gorilla: bw,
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
          XS: .5,
          nxw: !1
        },
        "Draugr Huntress": Ww,
        "Magma Golem": vw,
        "Spirit Golem": vw,
        "Spirit Wolf": Sw,
        "Spirit Bear": Cw,
        "Spirit Stag": Hw,
        "Spirit Gorilla": bw,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        Zombie: {
          ...Ww,
          defaultPose: "zombie"
        },
        Skeleton: Ww,
        Mummy: {
          ...Ww,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Iron Guardian": Ow,
        "Gold Guardian": Ow,
        "Diamond Guardian": Ow,
        "Moonstone Guardian": Ow,
        "Iron Goofy Golem": Ow,
        "Gold Goofy Golem": Ow,
        "Diamond Goofy Golem": Ow,
        "Moonstone Goofy Golem": Ow,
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
          XS: .5,
          nxw: !1
        }
      };

    function Dw(ww) {
      return mw[ww]
    }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
for (const ww in modules) Object.freeze(modules[ww]);