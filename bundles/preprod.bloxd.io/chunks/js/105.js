export const id = 105;
export const ids = [105];
export const modules = {
  10773: (UU, pU, aU) => {
    if (aU.d(pU, {
        d: () => sU,
        g: () => cU,
        k: () => dU,
        n: () => XU,
        o: () => lU,
        s: () => bU
      }), 56 == aU.j) var EU = aU(10776);
    const cU = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      XU = ["Blade", "Guard", "Handle"],
      dU = {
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
      HU = 4,
      sU = "Coal",
      hU = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      DU = 1.15,
      vU = 1.35,
      AU = .06,
      nU = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: UU => `${IU(.06*UU)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: UU => `Mobs you slay drop ${Math.round(4*UU)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: UU => `${IU(.12*UU)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: UU => `+${IU(.2*UU)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: UU => `${IU(.15*UU)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: UU => `Heal ${IU(.06*UU)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: UU => `${IU(.1*UU)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      MU = {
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
      KU = 56 == aU.j ? EU.d : null,
      VU = "skyblock:forged:";

    function bU(UU, pU) {
      return `${UU} ${pU}`
    }
    cU.flatMap((UU => XU.map((pU => bU(UU, pU)))));

    function CU(UU) {
      let {
        blade: pU,
        guard: aU,
        handle: EU
      } = UU;
      return `${VU}${pU.toLowerCase()}-${aU.toLowerCase()}-${EU.toLowerCase()}`
    }

    function rU(UU) {
      return "string" === typeof UU && UU.startsWith(VU)
    }

    function TU(UU) {
      if (!rU(UU)) return null;
      const pU = UU.slice(VU.length).split("-").map((UU => cU.find((pU => pU.toLowerCase() === UU))));
      return 3 !== pU.length || pU.includes(void 0) ? null : {
        blade: pU[0],
        guard: pU[1],
        handle: pU[2]
      }
    }

    function fU(UU) {
      let {
        blade: pU,
        guard: aU,
        handle: EU
      } = UU;
      const cU = dU;
      return HU * (cU[pU].value + cU[aU].value + cU[EU].value)
    }

    function WU(UU) {
      const pU = {},
        aU = {};
      for (const HU of XU) {
        var EU, cU;
        const XU = dU[FU(UU, HU)].trait;
        null !== XU && (pU[XU] = (null !== (EU = pU[XU]) && void 0 !== EU ? EU : 0) + hU[HU], aU[XU] = (null !== (cU = aU[XU]) && void 0 !== cU ? cU : 0) + 1)
      }
      for (const XU of Object.keys(pU)) {
        const UU = 3 === aU[XU] ? vU : 2 === aU[XU] ? DU : 1;
        pU[XU] = PU(pU[XU] * UU)
      }
      return pU
    }
    const qU = new Map;

    function lU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU;
      const EU = "string" === typeof UU ? TU(UU) : UU;
      if (null === EU) return null;
      const cU = CU(EU),
        XU = aU === KU ? qU.get(cU) : void 0;
      if (void 0 !== XU) return XU;
      const dU = RU(EU, null !== (pU = aU[cU]) && void 0 !== pU ? pU : {});
      return aU === KU && qU.set(cU, dU), dU
    }

    function RU(UU, pU) {
      var aU, EU, cU, XU, HU, sU, hU, DU, vU;
      const {
        blade: KU,
        guard: VU,
        handle: bU
      } = UU, rU = dU, TU = KU === VU && VU === bU, qU = PU((1 + rU[KU].bladeDamage) * (TU ? 1 + AU : 1)), lU = null !== (aU = pU.damageMultiplier) && void 0 !== aU ? aU : qU, RU = null !== (EU = pU.cooldownMultiplier) && void 0 !== EU ? EU : rU[bU].handleCooldown, FU = null !== (cU = pU.knockbackMultiplier) && void 0 !== cU ? cU : PU(1 + rU[bU].handleKnockback), xU = null !== (XU = pU.reachBonus) && void 0 !== XU ? XU : rU[bU].handleReach, zU = null !== (HU = pU.damageReduction) && void 0 !== HU ? HU : rU[VU].guardReduction, BU = null !== (sU = pU.traits) && void 0 !== sU ? sU : WU(UU), uU = null !== (hU = pU.ability) && void 0 !== hU ? hU : null, YU = void 0 !== pU.name, NU = null !== (DU = pU.name) && void 0 !== DU ? DU : TU ? `Pure ${KU} Sword` : `${rU[VU].epithet} ${KU} Sword`, LU = null !== (vU = pU.lore) && void 0 !== vU ? vU : `Forged by the Forge Mother from a ${KU.toLowerCase()} blade, ${VU.toLowerCase()} guard and ${bU.toLowerCase()} handle.`, GU = fU(UU), SU = rU[KU].value + rU[VU].value + rU[bU].value, iU = YU ? "Tier 5" : SU <= 4 ? "Tier 1" : SU <= 8 ? "Tier 2" : SU <= 14 ? "Tier 3" : SU <= 22 ? "Tier 4" : "Tier 5", jU = [];
      1 !== lU && jU.push(`${ZU(lU-1)} damage`), 1 !== RU && jU.push(`${IU(1/RU-1)} faster strikes`), 1 !== FU && jU.push(`${ZU(FU-1)} knockback`), xU > 0 && jU.push(`+${xU} reach`), zU > 0 && jU.push(`${IU(zU)} less damage taken while held`);
      const eU = [];
      for (const dU of Object.keys(BU)) eU.push(`${nU[dU].name}: ${nU[dU].describe(BU[dU])}`);
      return null !== uU && eU.push(`${MU[uU].name}: ${MU[uU].description}`), jU.push(...eU), {
        id: CU(UU),
        parts: UU,
        baseSword: rU[KU].baseSword,
        displayName: NU,
        lore: LU,
        properties: jU,
        effects: eU,
        named: YU,
        damageMultiplier: lU,
        cooldownMultiplier: RU,
        knockbackMultiplier: FU,
        reachBonus: xU,
        damageReduction: zU,
        traits: BU,
        ability: uU,
        coalCost: GU,
        enchantmentTier: iU,
        powerMultiplier: PU(lU / RU)
      }
    }

    function FU(UU, pU) {
      return "Blade" === pU ? UU.blade : "Guard" === pU ? UU.guard : UU.handle
    }

    function PU(UU) {
      return Math.round(100 * UU) / 100
    }

    function IU(UU) {
      return `${Math.round(100*UU)}%`
    }

    function ZU(UU) {
      return `${UU>=0?"+":""}${IU(UU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);