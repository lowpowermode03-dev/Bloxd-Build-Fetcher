export const id = 104;
export const ids = [104];
export const modules = {
  10743: (KK, wK, iK) => {
    if (iK.d(wK, {
        c: () => rK,
        d: () => aK,
        h: () => XK,
        l: () => AK,
        n: () => qK,
        r: () => cK
      }), 56 == iK.j) var pK = iK(10752);
    const aK = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      AK = ["Blade", "Guard", "Handle"],
      XK = {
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
      VK = 4,
      rK = "Coal",
      QK = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      WK = 1.15,
      UK = 1.35,
      vK = .06,
      sK = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: KK => `${LK(.06*KK)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: KK => `Mobs you slay drop ${Math.round(4*KK)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: KK => `${LK(.12*KK)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: KK => `+${LK(.2*KK)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: KK => `${LK(.15*KK)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: KK => `Heal ${LK(.06*KK)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: KK => `${LK(.1*KK)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      jK = {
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
      tK = 56 == iK.j ? pK.e : null,
      RK = "skyblock:forged:";

    function cK(KK, wK) {
      return `${KK} ${wK}`
    }
    aK.flatMap((KK => AK.map((wK => cK(KK, wK)))));

    function PK(KK) {
      let {
        blade: wK,
        guard: iK,
        handle: pK
      } = KK;
      return `${RK}${wK.toLowerCase()}-${iK.toLowerCase()}-${pK.toLowerCase()}`
    }

    function uK(KK) {
      if (! function(KK) {
          return "string" === typeof KK && KK.startsWith(RK)
        }(KK)) return null;
      const wK = KK.slice(RK.length).split("-").map((KK => aK.find((wK => wK.toLowerCase() === KK))));
      return 3 !== wK.length || wK.includes(void 0) ? null : {
        blade: wK[0],
        guard: wK[1],
        handle: wK[2]
      }
    }
    const YK = new Map;

    function qK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK;
      const pK = "string" === typeof KK ? uK(KK) : KK;
      if (null === pK) return null;
      const aK = PK(pK),
        rK = iK === tK ? YK.get(aK) : void 0;
      if (void 0 !== rK) return rK;
      const RK = function(KK, wK) {
        var iK, pK, aK, rK, tK, RK, cK, uK, YK;
        const {
          blade: qK,
          guard: hK,
          handle: NK
        } = KK, bK = XK, CK = qK === hK && hK === NK, DK = IK((1 + bK[qK].bladeDamage) * (CK ? 1 + vK : 1)), JK = null !== (iK = wK.damageMultiplier) && void 0 !== iK ? iK : DK, MK = null !== (pK = wK.cooldownMultiplier) && void 0 !== pK ? pK : bK[NK].handleCooldown, OK = null !== (aK = wK.knockbackMultiplier) && void 0 !== aK ? aK : IK(1 + bK[NK].handleKnockback), dK = null !== (rK = wK.reachBonus) && void 0 !== rK ? rK : bK[NK].handleReach, fK = null !== (tK = wK.damageReduction) && void 0 !== tK ? tK : bK[hK].guardReduction, eK = null !== (RK = wK.traits) && void 0 !== RK ? RK : function(KK) {
          const wK = {},
            iK = {};
          for (const VK of AK) {
            var pK, aK;
            const AK = XK[gK(KK, VK)].trait;
            null !== AK && (wK[AK] = (null !== (pK = wK[AK]) && void 0 !== pK ? pK : 0) + QK[VK], iK[AK] = (null !== (aK = iK[AK]) && void 0 !== aK ? aK : 0) + 1)
          }
          for (const AK of Object.keys(wK)) {
            const KK = 3 === iK[AK] ? UK : 2 === iK[AK] ? WK : 1;
            wK[AK] = IK(wK[AK] * KK)
          }
          return wK
        }(KK), oK = null !== (cK = wK.ability) && void 0 !== cK ? cK : null, FK = void 0 !== wK.name, ZK = null !== (uK = wK.name) && void 0 !== uK ? uK : CK ? `Pure ${qK} Sword` : `${bK[hK].epithet} ${qK} Sword`, xK = null !== (YK = wK.lore) && void 0 !== YK ? YK : `Forged by the Forge Mother from a ${qK.toLowerCase()} blade, ${hK.toLowerCase()} guard and ${NK.toLowerCase()} handle.`, yK = function(KK) {
          let {
            blade: wK,
            guard: iK,
            handle: pK
          } = KK;
          const aK = XK;
          return VK * (aK[wK].value + aK[iK].value + aK[pK].value)
        }(KK), zK = bK[qK].value + bK[hK].value + bK[NK].value, SK = FK ? "Tier 5" : zK <= 4 ? "Tier 1" : zK <= 8 ? "Tier 2" : zK <= 14 ? "Tier 3" : zK <= 22 ? "Tier 4" : "Tier 5", mK = [];
        1 !== JK && mK.push(`${HK(JK-1)} damage`);
        1 !== MK && mK.push(`${LK(1/MK-1)} faster strikes`);
        1 !== OK && mK.push(`${HK(OK-1)} knockback`);
        dK > 0 && mK.push(`+${dK} reach`);
        fK > 0 && mK.push(`${LK(fK)} less damage taken while held`);
        const TK = [];
        for (const AK of Object.keys(eK)) TK.push(`${sK[AK].name}: ${sK[AK].describe(eK[AK])}`);
        null !== oK && TK.push(`${jK[oK].name}: ${jK[oK].description}`);
        return mK.push(...TK), {
          id: PK(KK),
          parts: KK,
          baseSword: bK[qK].baseSword,
          displayName: ZK,
          lore: xK,
          properties: mK,
          effects: TK,
          named: FK,
          damageMultiplier: JK,
          cooldownMultiplier: MK,
          knockbackMultiplier: OK,
          reachBonus: dK,
          damageReduction: fK,
          traits: eK,
          ability: oK,
          coalCost: yK,
          enchantmentTier: SK,
          powerMultiplier: IK(JK / MK)
        }
      }(pK, null !== (wK = iK[aK]) && void 0 !== wK ? wK : {});
      return iK === tK && YK.set(aK, RK), RK
    }

    function gK(KK, wK) {
      return "Blade" === wK ? KK.blade : "Guard" === wK ? KK.guard : KK.handle
    }

    function IK(KK) {
      return Math.round(100 * KK) / 100
    }

    function LK(KK) {
      return `${Math.round(100*KK)}%`
    }

    function HK(KK) {
      return `${KK>=0?"+":""}${LK(KK)}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);