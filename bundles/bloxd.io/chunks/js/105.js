export const id = 105;
export const ids = [105];
export const modules = {
  10647: (DD, ED, aD) => {
    if (aD.d(ED, {
        d: () => nD,
        f: () => mD,
        j: () => TD,
        n: () => kD,
        p: () => wD,
        s: () => VD
      }), 56 == aD.j) var cD = aD(10649);
    const mD = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      kD = ["Blade", "Guard", "Handle"],
      TD = {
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
      vD = 4,
      nD = "Coal",
      sD = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      ID = 1.15,
      uD = 1.35,
      yD = .06,
      SD = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: DD => `${PD(.06*DD)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: DD => `Mobs you slay drop ${Math.round(4*DD)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: DD => `${PD(.12*DD)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: DD => `+${PD(.2*DD)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: DD => `${PD(.15*DD)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: DD => `Heal ${PD(.06*DD)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: DD => `${PD(.1*DD)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      CD = {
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
      FD = 56 == aD.j ? cD.b : null,
      jD = "skyblock:forged:";

    function VD(DD, ED) {
      return `${DD} ${ED}`
    }
    mD.flatMap((DD => kD.map((ED => VD(DD, ED)))));

    function eD(DD) {
      let {
        blade: ED,
        guard: aD,
        handle: cD
      } = DD;
      return `${jD}${ED.toLowerCase()}-${aD.toLowerCase()}-${cD.toLowerCase()}`
    }

    function bD(DD) {
      if (! function(DD) {
          return "string" === typeof DD && DD.startsWith(jD)
        }(DD)) return null;
      const ED = DD.slice(jD.length).split("-").map((DD => mD.find((ED => ED.toLowerCase() === DD))));
      return 3 !== ED.length || ED.includes(void 0) ? null : {
        blade: ED[0],
        guard: ED[1],
        handle: ED[2]
      }
    }
    const WD = new Map;

    function wD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FD;
      const cD = "string" === typeof DD ? bD(DD) : DD;
      if (null === cD) return null;
      const mD = eD(cD),
        nD = aD === FD ? WD.get(mD) : void 0;
      if (void 0 !== nD) return nD;
      const jD = function(DD, ED) {
        var aD, cD, mD, nD, FD, jD, VD, bD, WD;
        const {
          blade: wD,
          guard: GD,
          handle: tD
        } = DD, KD = TD, HD = wD === GD && GD === tD, QD = AD((1 + KD[wD].bladeDamage) * (HD ? 1 + yD : 1)), rD = null !== (aD = ED.damageMultiplier) && void 0 !== aD ? aD : QD, qD = null !== (cD = ED.cooldownMultiplier) && void 0 !== cD ? cD : KD[tD].handleCooldown, BD = null !== (mD = ED.knockbackMultiplier) && void 0 !== mD ? mD : AD(1 + KD[tD].handleKnockback), JD = null !== (nD = ED.reachBonus) && void 0 !== nD ? nD : KD[tD].handleReach, RD = null !== (FD = ED.damageReduction) && void 0 !== FD ? FD : KD[GD].guardReduction, XD = null !== (jD = ED.traits) && void 0 !== jD ? jD : function(DD) {
          const ED = {},
            aD = {};
          for (const vD of kD) {
            var cD, mD;
            const kD = TD[MD(DD, vD)].trait;
            null !== kD && (ED[kD] = (null !== (cD = ED[kD]) && void 0 !== cD ? cD : 0) + sD[vD], aD[kD] = (null !== (mD = aD[kD]) && void 0 !== mD ? mD : 0) + 1)
          }
          for (const kD of Object.keys(ED)) {
            const DD = 3 === aD[kD] ? uD : 2 === aD[kD] ? ID : 1;
            ED[kD] = AD(ED[kD] * DD)
          }
          return ED
        }(DD), oD = null !== (VD = ED.ability) && void 0 !== VD ? VD : null, LD = void 0 !== ED.name, xD = null !== (bD = ED.name) && void 0 !== bD ? bD : HD ? `Pure ${wD} Sword` : `${KD[GD].epithet} ${wD} Sword`, iD = null !== (WD = ED.lore) && void 0 !== WD ? WD : `Forged by the Forge Mother from a ${wD.toLowerCase()} blade, ${GD.toLowerCase()} guard and ${tD.toLowerCase()} handle.`, zD = function(DD) {
          let {
            blade: ED,
            guard: aD,
            handle: cD
          } = DD;
          const mD = TD;
          return vD * (mD[ED].value + mD[aD].value + mD[cD].value)
        }(DD), fD = KD[wD].value + KD[GD].value + KD[tD].value, lD = LD ? "Tier 5" : fD <= 4 ? "Tier 1" : fD <= 8 ? "Tier 2" : fD <= 14 ? "Tier 3" : fD <= 22 ? "Tier 4" : "Tier 5", hD = [];
        1 !== rD && hD.push(`${ND(rD-1)} damage`);
        1 !== qD && hD.push(`${PD(1/qD-1)} faster strikes`);
        1 !== BD && hD.push(`${ND(BD-1)} knockback`);
        JD > 0 && hD.push(`+${JD} reach`);
        RD > 0 && hD.push(`${PD(RD)} less damage taken while held`);
        const YD = [];
        for (const kD of Object.keys(XD)) YD.push(`${SD[kD].name}: ${SD[kD].describe(XD[kD])}`);
        null !== oD && YD.push(`${CD[oD].name}: ${CD[oD].description}`);
        return hD.push(...YD), {
          id: eD(DD),
          parts: DD,
          baseSword: KD[wD].baseSword,
          displayName: xD,
          lore: iD,
          properties: hD,
          effects: YD,
          named: LD,
          damageMultiplier: rD,
          cooldownMultiplier: qD,
          knockbackMultiplier: BD,
          reachBonus: JD,
          damageReduction: RD,
          traits: XD,
          ability: oD,
          coalCost: zD,
          enchantmentTier: lD,
          powerMultiplier: AD(rD / qD)
        }
      }(cD, null !== (ED = aD[mD]) && void 0 !== ED ? ED : {});
      return aD === FD && WD.set(mD, jD), jD
    }

    function MD(DD, ED) {
      return "Blade" === ED ? DD.blade : "Guard" === ED ? DD.guard : DD.handle
    }

    function AD(DD) {
      return Math.round(100 * DD) / 100
    }

    function PD(DD) {
      return `${Math.round(100*DD)}%`
    }

    function ND(DD) {
      return `${DD>=0?"+":""}${PD(DD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);