export const id = 105;
export const ids = [105];
export const modules = {
  10591: (mm, xm, Qm) => {
    if (Qm.d(xm, {
        c: () => Ym,
        g: () => Xm,
        k: () => nm,
        m: () => Om,
        n: () => Am,
        q: () => um
      }), 56 == Qm.j) var am = Qm(10594);
    const Xm = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Om = ["Blade", "Guard", "Handle"],
      nm = {
        Wood: {
          material: "Wood",
          baseSword: "Wood Sword",
          value: 1,
          epithet: "Timber",
          palette: ["#b88a52", "#7d5a32", "#3d2a14"],
          trait: null,
          bladeDamage: 0,
          guardReduction: 0,
          handleCooldown: 1,
          handleKnockback: 0,
          handleReach: 0
        },
        Stone: {
          material: "Stone",
          baseSword: "Stone Sword",
          value: 1,
          epithet: "Flint",
          palette: ["#a3a3a3", "#6e6e6e", "#333333"],
          trait: null,
          bladeDamage: .03,
          guardReduction: .02,
          handleCooldown: .98,
          handleKnockback: .05,
          handleReach: 0
        },
        Iron: {
          material: "Iron",
          baseSword: "Iron Sword",
          value: 2,
          epithet: "Ironclad",
          palette: ["#e6e6e6", "#a8a8a8", "#444444"],
          trait: "defence",
          bladeDamage: .06,
          guardReduction: .05,
          handleCooldown: .95,
          handleKnockback: .1,
          handleReach: 0
        },
        Gold: {
          material: "Gold",
          baseSword: "Gold Sword",
          value: 2,
          epithet: "Gilded",
          palette: ["#ffe766", "#e0a91d", "#6b4a07"],
          trait: "coins",
          bladeDamage: .07,
          guardReduction: .04,
          handleCooldown: .94,
          handleKnockback: .05,
          handleReach: 0
        },
        Diamond: {
          material: "Diamond",
          baseSword: "Diamond Sword",
          value: 4,
          epithet: "Brilliant",
          palette: ["#8ff5ec", "#2fbcb0", "#0d4f4a"],
          trait: "crit",
          bladeDamage: .12,
          guardReduction: .07,
          handleCooldown: .92,
          handleKnockback: .1,
          handleReach: 0
        },
        Moonstone: {
          material: "Moonstone",
          baseSword: "Moonstone Sword",
          value: 4,
          epithet: "Moonlit",
          palette: ["#d9d2ff", "#8f7fe0", "#352a73"],
          trait: "bossBane",
          bladeDamage: .15,
          guardReduction: .08,
          handleCooldown: .9,
          handleKnockback: .1,
          handleReach: .25
        },
        Magmasteel: {
          material: "Magmasteel",
          baseSword: "Magmasteel Sword",
          value: 8,
          epithet: "Molten",
          palette: ["#ffb347", "#e0461b", "#4f1208"],
          trait: "firePool",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .88,
          handleKnockback: .2,
          handleReach: .35
        },
        Sanguine: {
          material: "Sanguine",
          baseSword: "Sanguine Sword",
          value: 8,
          epithet: "Crimson",
          palette: ["#ff6b7a", "#b0172f", "#45040f"],
          trait: "lifesteal",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .87,
          handleKnockback: .15,
          handleReach: .35
        },
        Astral: {
          material: "Astral",
          baseSword: "Astral Sword",
          value: 10,
          epithet: "Starforged",
          palette: ["#9fd8ff", "#5a6bff", "#1c1550"],
          trait: "starfall",
          bladeDamage: .4,
          guardReduction: .12,
          handleCooldown: .83,
          handleKnockback: .2,
          handleReach: .5
        }
      },
      gm = 4,
      Ym = "Coal",
      cm = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Km = 1.15,
      ym = 1.35,
      em = .06,
      Fm = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: mm => `${om(.06*mm)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: mm => `Mobs you slay drop ${Math.round(4*mm)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: mm => `${om(.12*mm)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: mm => `+${om(.2*mm)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: mm => `${om(.15*mm)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: mm => `Heal ${om(.06*mm)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: mm => `${om(.1*mm)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      bm = {
        eclipseField: {
          name: "Eclipse Field",
          description: "Right-click: slow every mob within 6 blocks for 3s",
          cooldownMs: 25e3
        },
        starfall: {
          name: "Meteor Shower",
          description: "Right-click: call five falling stars around you",
          cooldownMs: 3e4
        },
        magmaWave: {
          name: "Magma Wave",
          description: "Right-click: lay a line of fire pools ahead of you",
          cooldownMs: 2e4
        },
        bloodPact: {
          name: "Blood Pact",
          description: "Right-click: heal 30% of your health",
          cooldownMs: 4e4
        },
        moonDash: {
          name: "Moon Dash",
          description: "Right-click: dash forward, striking mobs you pass",
          cooldownMs: 12e3
        },
        warcry: {
          name: "Warcry",
          description: "Right-click: deal 30% more damage for 8s",
          cooldownMs: 35e3
        },
        quake: {
          name: "Quake",
          description: "Right-click: slam the ground, hurling mobs within 5 blocks",
          cooldownMs: 18e3
        },
        gildedEdge: {
          name: "Gilded Edge",
          description: "Right-click: your next 5 hits deal 50% more damage",
          cooldownMs: 25e3
        }
      },
      Vm = 56 == Qm.j ? am.c : null,
      Dm = "skyblock:forged:";

    function um(mm, xm) {
      return `${mm} ${xm}`
    }
    Xm.flatMap((mm => Om.map((xm => um(mm, xm)))));

    function Pm(mm) {
      let {
        blade: xm,
        guard: Qm,
        handle: am
      } = mm;
      return `${Dm}${xm.toLowerCase()}-${Qm.toLowerCase()}-${am.toLowerCase()}`
    }

    function tm(mm) {
      if (! function(mm) {
          return "string" === typeof mm && mm.startsWith(Dm)
        }(mm)) return null;
      const xm = mm.slice(Dm.length).split("-").map((mm => Xm.find((xm => xm.toLowerCase() === mm))));
      return 3 !== xm.length || xm.includes(void 0) ? null : {
        blade: xm[0],
        guard: xm[1],
        handle: xm[2]
      }
    }
    const Jm = new Map;

    function Am(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vm;
      const am = "string" === typeof mm ? tm(mm) : mm;
      if (null === am) return null;
      const Xm = Pm(am),
        Ym = Qm === Vm ? Jm.get(Xm) : void 0;
      if (void 0 !== Ym) return Ym;
      const Dm = function(mm, xm) {
        var Qm, am, Xm, Ym, Vm, Dm, um, tm, Jm;
        const {
          blade: Am,
          guard: Tm,
          handle: rm
        } = mm, dm = nm, sm = Am === Tm && Tm === rm, Gm = km((1 + dm[Am].bladeDamage) * (sm ? 1 + em : 1)), fm = null !== (Qm = xm.damageMultiplier) && void 0 !== Qm ? Qm : Gm, hm = null !== (am = xm.cooldownMultiplier) && void 0 !== am ? am : dm[rm].handleCooldown, Um = null !== (Xm = xm.knockbackMultiplier) && void 0 !== Xm ? Xm : km(1 + dm[rm].handleKnockback), Nm = null !== (Ym = xm.reachBonus) && void 0 !== Ym ? Ym : dm[rm].handleReach, wm = null !== (Vm = xm.damageReduction) && void 0 !== Vm ? Vm : dm[Tm].guardReduction, Im = null !== (Dm = xm.traits) && void 0 !== Dm ? Dm : function(mm) {
          const xm = {},
            Qm = {};
          for (const gm of Om) {
            var am, Xm;
            const Om = nm[Zm(mm, gm)].trait;
            null !== Om && (xm[Om] = (null !== (am = xm[Om]) && void 0 !== am ? am : 0) + cm[gm], Qm[Om] = (null !== (Xm = Qm[Om]) && void 0 !== Xm ? Xm : 0) + 1)
          }
          for (const Om of Object.keys(xm)) {
            const mm = 3 === Qm[Om] ? ym : 2 === Qm[Om] ? Km : 1;
            xm[Om] = km(xm[Om] * mm)
          }
          return xm
        }(mm), Em = null !== (um = xm.ability) && void 0 !== um ? um : null, Bm = void 0 !== xm.name, pm = null !== (tm = xm.name) && void 0 !== tm ? tm : sm ? `Pure ${Am} Sword` : `${dm[Tm].epithet} ${Am} Sword`, lm = null !== (Jm = xm.lore) && void 0 !== Jm ? Jm : `Forged by the Forge Mother from a ${Am.toLowerCase()} blade, ${Tm.toLowerCase()} guard and ${rm.toLowerCase()} handle.`, Mm = function(mm) {
          let {
            blade: xm,
            guard: Qm,
            handle: am
          } = mm;
          const Xm = nm;
          return gm * (Xm[xm].value + Xm[Qm].value + Xm[am].value)
        }(mm), im = dm[Am].value + dm[Tm].value + dm[rm].value, Wm = Bm ? "Tier 5" : im <= 4 ? "Tier 1" : im <= 8 ? "Tier 2" : im <= 14 ? "Tier 3" : im <= 22 ? "Tier 4" : "Tier 5", jm = [];
        1 !== fm && jm.push(`${Sm(fm-1)} damage`);
        1 !== hm && jm.push(`${om(1/hm-1)} faster strikes`);
        1 !== Um && jm.push(`${Sm(Um-1)} knockback`);
        Nm > 0 && jm.push(`+${Nm} reach`);
        wm > 0 && jm.push(`${om(wm)} less damage taken while held`);
        const qm = [];
        for (const Om of Object.keys(Im)) qm.push(`${Fm[Om].name}: ${Fm[Om].describe(Im[Om])}`);
        null !== Em && qm.push(`${bm[Em].name}: ${bm[Em].description}`);
        return jm.push(...qm), {
          id: Pm(mm),
          parts: mm,
          baseSword: dm[Am].baseSword,
          displayName: pm,
          lore: lm,
          properties: jm,
          effects: qm,
          named: Bm,
          damageMultiplier: fm,
          cooldownMultiplier: hm,
          knockbackMultiplier: Um,
          reachBonus: Nm,
          damageReduction: wm,
          traits: Im,
          ability: Em,
          coalCost: Mm,
          enchantmentTier: Wm,
          powerMultiplier: km(fm / hm)
        }
      }(am, null !== (xm = Qm[Xm]) && void 0 !== xm ? xm : {});
      return Qm === Vm && Jm.set(Xm, Dm), Dm
    }

    function Zm(mm, xm) {
      return "Blade" === xm ? mm.blade : "Guard" === xm ? mm.guard : mm.handle
    }

    function km(mm) {
      return Math.round(100 * mm) / 100
    }

    function om(mm) {
      return `${Math.round(100*mm)}%`
    }

    function Sm(mm) {
      return `${mm>=0?"+":""}${om(mm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);