export const id = 102;
export const ids = [102];
export const modules = {
  9826: (EE, mE, XE) => {
    if (XE.d(mE, {
        d: () => DE,
        f: () => OE,
        h: () => lE,
        j: () => pE,
        l: () => yE,
        p: () => PE
      }), 54 == XE.j) var uE = XE(9835);
    const OE = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      pE = ["Blade", "Guard", "Handle"],
      lE = {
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
      UE = 4,
      DE = "Coal",
      qE = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      CE = 1.15,
      IE = 1.35,
      cE = .06,
      LE = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: EE => `${hE(.06*EE)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: EE => `Mobs you slay drop ${Math.round(4*EE)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: EE => `${hE(.12*EE)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: EE => `+${hE(.2*EE)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: EE => `${hE(.15*EE)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: EE => `Heal ${hE(.06*EE)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: EE => `${hE(.1*EE)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      ME = {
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
      eE = 54 == XE.j ? uE.c : null,
      AE = "skyblock:forged:";

    function PE(EE, mE) {
      return `${EE} ${mE}`
    }
    OE.flatMap((EE => pE.map((mE => PE(EE, mE)))));

    function oE(EE) {
      let {
        blade: mE,
        guard: XE,
        handle: uE
      } = EE;
      return `${AE}${mE.toLowerCase()}-${XE.toLowerCase()}-${uE.toLowerCase()}`
    }

    function JE(EE) {
      if (! function(EE) {
          return "string" === typeof EE && EE.startsWith(AE)
        }(EE)) return null;
      const mE = EE.slice(AE.length).split("-").map((EE => OE.find((mE => mE.toLowerCase() === EE))));
      return 3 !== mE.length || mE.includes(void 0) ? null : {
        blade: mE[0],
        guard: mE[1],
        handle: mE[2]
      }
    }
    const TE = new Map;

    function yE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE;
      const uE = "string" === typeof EE ? JE(EE) : EE;
      if (null === uE) return null;
      const OE = oE(uE),
        DE = XE === eE ? TE.get(OE) : void 0;
      if (void 0 !== DE) return DE;
      const AE = function(EE, mE) {
        var XE, uE, OE, DE, eE, AE, PE, JE, TE;
        const {
          blade: yE,
          guard: zE,
          handle: QE
        } = EE, SE = lE, iE = yE === zE && zE === QE, sE = HE((1 + SE[yE].bladeDamage) * (iE ? 1 + cE : 1)), RE = null !== (XE = mE.damageMultiplier) && void 0 !== XE ? XE : sE, BE = null !== (uE = mE.cooldownMultiplier) && void 0 !== uE ? uE : SE[QE].handleCooldown, fE = null !== (OE = mE.knockbackMultiplier) && void 0 !== OE ? OE : HE(1 + SE[QE].handleKnockback), KE = null !== (DE = mE.reachBonus) && void 0 !== DE ? DE : SE[QE].handleReach, gE = null !== (eE = mE.damageReduction) && void 0 !== eE ? eE : SE[zE].guardReduction, WE = null !== (AE = mE.traits) && void 0 !== AE ? AE : function(EE) {
          const mE = {},
            XE = {};
          for (const UE of pE) {
            var uE, OE;
            const pE = lE[bE(EE, UE)].trait;
            null !== pE && (mE[pE] = (null !== (uE = mE[pE]) && void 0 !== uE ? uE : 0) + qE[UE], XE[pE] = (null !== (OE = XE[pE]) && void 0 !== OE ? OE : 0) + 1)
          }
          for (const pE of Object.keys(mE)) {
            const EE = 3 === XE[pE] ? IE : 2 === XE[pE] ? CE : 1;
            mE[pE] = HE(mE[pE] * EE)
          }
          return mE
        }(EE), xE = null !== (PE = mE.ability) && void 0 !== PE ? PE : null, NE = void 0 !== mE.name, FE = null !== (JE = mE.name) && void 0 !== JE ? JE : iE ? `Pure ${yE} Sword` : `${SE[zE].epithet} ${yE} Sword`, wE = null !== (TE = mE.lore) && void 0 !== TE ? TE : `Forged by the Forge Mother from a ${yE.toLowerCase()} blade, ${zE.toLowerCase()} guard and ${QE.toLowerCase()} handle.`, GE = function(EE) {
          let {
            blade: mE,
            guard: XE,
            handle: uE
          } = EE;
          const OE = lE;
          return UE * (OE[mE].value + OE[XE].value + OE[uE].value)
        }(EE), vE = SE[yE].value + SE[zE].value + SE[QE].value, nE = NE ? "Tier 5" : vE <= 4 ? "Tier 1" : vE <= 8 ? "Tier 2" : vE <= 14 ? "Tier 3" : vE <= 22 ? "Tier 4" : "Tier 5", VE = [];
        1 !== RE && VE.push(`${jE(RE-1)} damage`);
        1 !== BE && VE.push(`${hE(1/BE-1)} faster strikes`);
        1 !== fE && VE.push(`${jE(fE-1)} knockback`);
        KE > 0 && VE.push(`+${KE} reach`);
        gE > 0 && VE.push(`${hE(gE)} less damage taken while held`);
        const YE = [];
        for (const pE of Object.keys(WE)) YE.push(`${LE[pE].name}: ${LE[pE].describe(WE[pE])}`);
        null !== xE && YE.push(`${ME[xE].name}: ${ME[xE].description}`);
        return VE.push(...YE), {
          id: oE(EE),
          parts: EE,
          baseSword: SE[yE].baseSword,
          displayName: FE,
          lore: wE,
          properties: VE,
          effects: YE,
          named: NE,
          damageMultiplier: RE,
          cooldownMultiplier: BE,
          knockbackMultiplier: fE,
          reachBonus: KE,
          damageReduction: gE,
          traits: WE,
          ability: xE,
          coalCost: GE,
          enchantmentTier: nE,
          powerMultiplier: HE(RE / BE)
        }
      }(uE, null !== (mE = XE[OE]) && void 0 !== mE ? mE : {});
      return XE === eE && TE.set(OE, AE), AE
    }

    function bE(EE, mE) {
      return "Blade" === mE ? EE.blade : "Guard" === mE ? EE.guard : EE.handle
    }

    function HE(EE) {
      return Math.round(100 * EE) / 100
    }

    function hE(EE) {
      return `${Math.round(100*EE)}%`
    }

    function jE(EE) {
      return `${EE>=0?"+":""}${hE(EE)}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);