export const id = 105;
export const ids = [105];
export const modules = {
  10845: (CC, FC, zC) => {
    if (zC.d(FC, {
        d: () => kC,
        f: () => wC,
        g: () => gC,
        h: () => cC,
        i: () => aC,
        j: () => JC
      }), 56 == zC.j) var IC = zC(10852);
    const wC = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      cC = ["Blade", "Guard", "Handle"],
      gC = {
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
      yC = 4,
      kC = "Coal",
      GC = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      vC = 1.15,
      pC = 1.35,
      nC = .06,
      MC = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: CC => `${bC(.06*CC)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: CC => `Mobs you slay drop ${Math.round(4*CC)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: CC => `${bC(.12*CC)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: CC => `+${bC(.2*CC)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: CC => `${bC(.15*CC)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: CC => `Heal ${bC(.06*CC)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: CC => `${bC(.1*CC)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      NC = {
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
      iC = 56 == zC.j ? IC.b : null,
      tC = "skyblock:forged:";

    function JC(CC, FC) {
      return `${CC} ${FC}`
    }
    wC.flatMap((CC => cC.map((FC => JC(CC, FC)))));

    function fC(CC) {
      let {
        blade: FC,
        guard: zC,
        handle: IC
      } = CC;
      return `${tC}${FC.toLowerCase()}-${zC.toLowerCase()}-${IC.toLowerCase()}`
    }

    function UC(CC) {
      return "string" === typeof CC && CC.startsWith(tC)
    }

    function SC(CC) {
      if (!UC(CC)) return null;
      const FC = CC.slice(tC.length).split("-").map((CC => wC.find((FC => FC.toLowerCase() === CC))));
      return 3 !== FC.length || FC.includes(void 0) ? null : {
        blade: FC[0],
        guard: FC[1],
        handle: FC[2]
      }
    }

    function PC(CC) {
      let {
        blade: FC,
        guard: zC,
        handle: IC
      } = CC;
      const wC = gC;
      return yC * (wC[FC].value + wC[zC].value + wC[IC].value)
    }

    function WC(CC) {
      const FC = {},
        zC = {};
      for (const yC of cC) {
        var IC, wC;
        const cC = gC[RC(CC, yC)].trait;
        null !== cC && (FC[cC] = (null !== (IC = FC[cC]) && void 0 !== IC ? IC : 0) + GC[yC], zC[cC] = (null !== (wC = zC[cC]) && void 0 !== wC ? wC : 0) + 1)
      }
      for (const cC of Object.keys(FC)) {
        const CC = 3 === zC[cC] ? pC : 2 === zC[cC] ? vC : 1;
        FC[cC] = OC(FC[cC] * CC)
      }
      return FC
    }
    const VC = new Map;

    function aC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iC;
      const IC = "string" === typeof CC ? SC(CC) : CC;
      if (null === IC) return null;
      const wC = fC(IC),
        cC = zC === iC ? VC.get(wC) : void 0;
      if (void 0 !== cC) return cC;
      const gC = HC(IC, null !== (FC = zC[wC]) && void 0 !== FC ? FC : {});
      return zC === iC && VC.set(wC, gC), gC
    }

    function HC(CC, FC) {
      var zC, IC, wC, cC, yC, kC, GC, vC, pC;
      const {
        blade: iC,
        guard: tC,
        handle: JC
      } = CC, UC = gC, SC = iC === tC && tC === JC, VC = OC((1 + UC[iC].bladeDamage) * (SC ? 1 + nC : 1)), aC = null !== (zC = FC.damageMultiplier) && void 0 !== zC ? zC : VC, HC = null !== (IC = FC.cooldownMultiplier) && void 0 !== IC ? IC : UC[JC].handleCooldown, RC = null !== (wC = FC.knockbackMultiplier) && void 0 !== wC ? wC : OC(1 + UC[JC].handleKnockback), ZC = null !== (cC = FC.reachBonus) && void 0 !== cC ? cC : UC[JC].handleReach, EC = null !== (yC = FC.damageReduction) && void 0 !== yC ? yC : UC[tC].guardReduction, QC = null !== (kC = FC.traits) && void 0 !== kC ? kC : WC(CC), DC = null !== (GC = FC.ability) && void 0 !== GC ? GC : null, uC = void 0 !== FC.name, qC = null !== (vC = FC.name) && void 0 !== vC ? vC : SC ? `Pure ${iC} Sword` : `${UC[tC].epithet} ${iC} Sword`, dC = null !== (pC = FC.lore) && void 0 !== pC ? pC : `Forged by the Forge Mother from a ${iC.toLowerCase()} blade, ${tC.toLowerCase()} guard and ${JC.toLowerCase()} handle.`, hC = PC(CC), TC = UC[iC].value + UC[tC].value + UC[JC].value, BC = uC ? "Tier 5" : TC <= 4 ? "Tier 1" : TC <= 8 ? "Tier 2" : TC <= 14 ? "Tier 3" : TC <= 22 ? "Tier 4" : "Tier 5", XC = [];
      1 !== aC && XC.push(`${xC(aC-1)} damage`), 1 !== HC && XC.push(`${bC(1/HC-1)} faster strikes`), 1 !== RC && XC.push(`${xC(RC-1)} knockback`), ZC > 0 && XC.push(`+${ZC} reach`), EC > 0 && XC.push(`${bC(EC)} less damage taken while held`);
      const mC = [];
      for (const gC of Object.keys(QC)) mC.push(`${MC[gC].name}: ${MC[gC].describe(QC[gC])}`);
      return null !== DC && mC.push(`${NC[DC].name}: ${NC[DC].description}`), XC.push(...mC), {
        id: fC(CC),
        parts: CC,
        baseSword: UC[iC].baseSword,
        displayName: qC,
        lore: dC,
        properties: XC,
        effects: mC,
        named: uC,
        damageMultiplier: aC,
        cooldownMultiplier: HC,
        knockbackMultiplier: RC,
        reachBonus: ZC,
        damageReduction: EC,
        traits: QC,
        ability: DC,
        coalCost: hC,
        enchantmentTier: BC,
        powerMultiplier: OC(aC / HC)
      }
    }

    function RC(CC, FC) {
      return "Blade" === FC ? CC.blade : "Guard" === FC ? CC.guard : CC.handle
    }

    function OC(CC) {
      return Math.round(100 * CC) / 100
    }

    function bC(CC) {
      return `${Math.round(100*CC)}%`
    }

    function xC(CC) {
      return `${CC>=0?"+":""}${bC(CC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);