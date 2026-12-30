export const id = 104;
export const ids = [104];
export const modules = {
  10606: (mm, Hm, Um) => {
    if (Um.d(Hm, {
        e: () => Pm,
        f: () => xm,
        h: () => Dm,
        k: () => Am,
        n: () => Mm,
        o: () => Im
      }), 56 == Um.j) var dm = Um(10612);
    const xm = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Am = ["Blade", "Guard", "Handle"],
      Dm = {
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
      Bm = 4,
      Pm = "Coal",
      Lm = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Fm = 1.15,
      hm = 1.35,
      bm = .06,
      am = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: mm => `${qm(.06*mm)} less damage taken`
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
          describe: mm => `${qm(.12*mm)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: mm => `+${qm(.2*mm)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: mm => `${qm(.15*mm)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: mm => `Heal ${qm(.06*mm)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: mm => `${qm(.1*mm)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      km = {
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
      Rm = 56 == Um.j ? dm.b : null,
      lm = "skyblock:forged:";

    function Im(mm, Hm) {
      return `${mm} ${Hm}`
    }
    xm.flatMap((mm => Am.map((Hm => Im(mm, Hm)))));

    function Nm(mm) {
      let {
        blade: Hm,
        guard: Um,
        handle: dm
      } = mm;
      return `${lm}${Hm.toLowerCase()}-${Um.toLowerCase()}-${dm.toLowerCase()}`
    }

    function sm(mm) {
      if (! function(mm) {
          return "string" === typeof mm && mm.startsWith(lm)
        }(mm)) return null;
      const Hm = mm.slice(lm.length).split("-").map((mm => xm.find((Hm => Hm.toLowerCase() === mm))));
      return 3 !== Hm.length || Hm.includes(void 0) ? null : {
        blade: Hm[0],
        guard: Hm[1],
        handle: Hm[2]
      }
    }
    const pm = new Map;

    function Mm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rm;
      const dm = "string" === typeof mm ? sm(mm) : mm;
      if (null === dm) return null;
      const xm = Nm(dm),
        Pm = Um === Rm ? pm.get(xm) : void 0;
      if (void 0 !== Pm) return Pm;
      const lm = function(mm, Hm) {
        var Um, dm, xm, Pm, Rm, lm, Im, sm, pm;
        const {
          blade: Mm,
          guard: Xm,
          handle: tm
        } = mm, jm = Dm, Zm = Mm === Xm && Xm === tm, Cm = Qm((1 + jm[Mm].bladeDamage) * (Zm ? 1 + bm : 1)), nm = null !== (Um = Hm.damageMultiplier) && void 0 !== Um ? Um : Cm, om = null !== (dm = Hm.cooldownMultiplier) && void 0 !== dm ? dm : jm[tm].handleCooldown, zm = null !== (xm = Hm.knockbackMultiplier) && void 0 !== xm ? xm : Qm(1 + jm[tm].handleKnockback), Jm = null !== (Pm = Hm.reachBonus) && void 0 !== Pm ? Pm : jm[tm].handleReach, um = null !== (Rm = Hm.damageReduction) && void 0 !== Rm ? Rm : jm[Xm].guardReduction, Tm = null !== (lm = Hm.traits) && void 0 !== lm ? lm : function(mm) {
          const Hm = {},
            Um = {};
          for (const Bm of Am) {
            var dm, xm;
            const Am = Dm[Km(mm, Bm)].trait;
            null !== Am && (Hm[Am] = (null !== (dm = Hm[Am]) && void 0 !== dm ? dm : 0) + Lm[Bm], Um[Am] = (null !== (xm = Um[Am]) && void 0 !== xm ? xm : 0) + 1)
          }
          for (const Am of Object.keys(Hm)) {
            const mm = 3 === Um[Am] ? hm : 2 === Um[Am] ? Fm : 1;
            Hm[Am] = Qm(Hm[Am] * mm)
          }
          return Hm
        }(mm), em = null !== (Im = Hm.ability) && void 0 !== Im ? Im : null, Sm = void 0 !== Hm.name, rm = null !== (sm = Hm.name) && void 0 !== sm ? sm : Zm ? `Pure ${Mm} Sword` : `${jm[Xm].epithet} ${Mm} Sword`, gm = null !== (pm = Hm.lore) && void 0 !== pm ? pm : `Forged by the Forge Mother from a ${Mm.toLowerCase()} blade, ${Xm.toLowerCase()} guard and ${tm.toLowerCase()} handle.`, ym = function(mm) {
          let {
            blade: Hm,
            guard: Um,
            handle: dm
          } = mm;
          const xm = Dm;
          return Bm * (xm[Hm].value + xm[Um].value + xm[dm].value)
        }(mm), Em = jm[Mm].value + jm[Xm].value + jm[tm].value, Vm = Sm ? "Tier 5" : Em <= 4 ? "Tier 1" : Em <= 8 ? "Tier 2" : Em <= 14 ? "Tier 3" : Em <= 22 ? "Tier 4" : "Tier 5", Wm = [];
        1 !== nm && Wm.push(`${cm(nm-1)} damage`);
        1 !== om && Wm.push(`${qm(1/om-1)} faster strikes`);
        1 !== zm && Wm.push(`${cm(zm-1)} knockback`);
        Jm > 0 && Wm.push(`+${Jm} reach`);
        um > 0 && Wm.push(`${qm(um)} less damage taken while held`);
        const Om = [];
        for (const Am of Object.keys(Tm)) Om.push(`${am[Am].name}: ${am[Am].describe(Tm[Am])}`);
        null !== em && Om.push(`${km[em].name}: ${km[em].description}`);
        return Wm.push(...Om), {
          id: Nm(mm),
          parts: mm,
          baseSword: jm[Mm].baseSword,
          displayName: rm,
          lore: gm,
          properties: Wm,
          effects: Om,
          named: Sm,
          damageMultiplier: nm,
          cooldownMultiplier: om,
          knockbackMultiplier: zm,
          reachBonus: Jm,
          damageReduction: um,
          traits: Tm,
          ability: em,
          coalCost: ym,
          enchantmentTier: Vm,
          powerMultiplier: Qm(nm / om)
        }
      }(dm, null !== (Hm = Um[xm]) && void 0 !== Hm ? Hm : {});
      return Um === Rm && pm.set(xm, lm), lm
    }

    function Km(mm, Hm) {
      return "Blade" === Hm ? mm.blade : "Guard" === Hm ? mm.guard : mm.handle
    }

    function Qm(mm) {
      return Math.round(100 * mm) / 100
    }

    function qm(mm) {
      return `${Math.round(100*mm)}%`
    }

    function cm(mm) {
      return `${mm>=0?"+":""}${qm(mm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);