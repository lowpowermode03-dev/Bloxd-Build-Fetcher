export const id = 102;
export const ids = [102];
export const modules = {
  9830: (FF, LF, yF) => {
    if (yF.d(LF, {
        c: () => uF,
        g: () => VF,
        h: () => ZF,
        k: () => UF,
        m: () => wF,
        q: () => bF
      }), 54 == yF.j) var EF = yF(9838);
    const VF = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      UF = ["Blade", "Guard", "Handle"],
      ZF = {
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
      pF = 4,
      uF = "Coal",
      HF = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      NF = 1.15,
      rF = 1.35,
      AF = .06,
      CF = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: FF => `${qF(.06*FF)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: FF => `Mobs you slay drop ${Math.round(4*FF)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: FF => `${qF(.12*FF)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: FF => `+${qF(.2*FF)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: FF => `${qF(.15*FF)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: FF => `Heal ${qF(.06*FF)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: FF => `${qF(.1*FF)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      JF = {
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
      GF = 54 == yF.j ? EF.e : null,
      eF = "skyblock:forged:";

    function bF(FF, LF) {
      return `${FF} ${LF}`
    }
    VF.flatMap((FF => UF.map((LF => bF(FF, LF)))));

    function vF(FF) {
      let {
        blade: LF,
        guard: yF,
        handle: EF
      } = FF;
      return `${eF}${LF.toLowerCase()}-${yF.toLowerCase()}-${EF.toLowerCase()}`
    }

    function QF(FF) {
      if (! function(FF) {
          return "string" === typeof FF && FF.startsWith(eF)
        }(FF)) return null;
      const LF = FF.slice(eF.length).split("-").map((FF => VF.find((LF => LF.toLowerCase() === FF))));
      return 3 !== LF.length || LF.includes(void 0) ? null : {
        blade: LF[0],
        guard: LF[1],
        handle: LF[2]
      }
    }
    const MF = new Map;

    function wF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GF;
      const EF = "string" === typeof FF ? QF(FF) : FF;
      if (null === EF) return null;
      const VF = vF(EF),
        uF = yF === GF ? MF.get(VF) : void 0;
      if (void 0 !== uF) return uF;
      const eF = function(FF, LF) {
        var yF, EF, VF, uF, GF, eF, bF, QF, MF;
        const {
          blade: wF,
          guard: fF,
          handle: tF
        } = FF, XF = ZF, kF = wF === fF && fF === tF, PF = RF((1 + XF[wF].bladeDamage) * (kF ? 1 + AF : 1)), nF = null !== (yF = LF.damageMultiplier) && void 0 !== yF ? yF : PF, IF = null !== (EF = LF.cooldownMultiplier) && void 0 !== EF ? EF : XF[tF].handleCooldown, DF = null !== (VF = LF.knockbackMultiplier) && void 0 !== VF ? VF : RF(1 + XF[tF].handleKnockback), WF = null !== (uF = LF.reachBonus) && void 0 !== uF ? uF : XF[tF].handleReach, KF = null !== (GF = LF.damageReduction) && void 0 !== GF ? GF : XF[fF].guardReduction, cF = null !== (eF = LF.traits) && void 0 !== eF ? eF : function(FF) {
          const LF = {},
            yF = {};
          for (const pF of UF) {
            var EF, VF;
            const UF = ZF[aF(FF, pF)].trait;
            null !== UF && (LF[UF] = (null !== (EF = LF[UF]) && void 0 !== EF ? EF : 0) + HF[pF], yF[UF] = (null !== (VF = yF[UF]) && void 0 !== VF ? VF : 0) + 1)
          }
          for (const UF of Object.keys(LF)) {
            const FF = 3 === yF[UF] ? rF : 2 === yF[UF] ? NF : 1;
            LF[UF] = RF(LF[UF] * FF)
          }
          return LF
        }(FF), mF = null !== (bF = LF.ability) && void 0 !== bF ? bF : null, hF = void 0 !== LF.name, zF = null !== (QF = LF.name) && void 0 !== QF ? QF : kF ? `Pure ${wF} Sword` : `${XF[fF].epithet} ${wF} Sword`, BF = null !== (MF = LF.lore) && void 0 !== MF ? MF : `Forged by the Forge Mother from a ${wF.toLowerCase()} blade, ${fF.toLowerCase()} guard and ${tF.toLowerCase()} handle.`, oF = function(FF) {
          let {
            blade: LF,
            guard: yF,
            handle: EF
          } = FF;
          const VF = ZF;
          return pF * (VF[LF].value + VF[yF].value + VF[EF].value)
        }(FF), sF = XF[wF].value + XF[fF].value + XF[tF].value, SF = hF ? "Tier 5" : sF <= 4 ? "Tier 1" : sF <= 8 ? "Tier 2" : sF <= 14 ? "Tier 3" : sF <= 22 ? "Tier 4" : "Tier 5", lF = [];
        1 !== nF && lF.push(`${gF(nF-1)} damage`);
        1 !== IF && lF.push(`${qF(1/IF-1)} faster strikes`);
        1 !== DF && lF.push(`${gF(DF-1)} knockback`);
        WF > 0 && lF.push(`+${WF} reach`);
        KF > 0 && lF.push(`${qF(KF)} less damage taken while held`);
        const OF = [];
        for (const UF of Object.keys(cF)) OF.push(`${CF[UF].name}: ${CF[UF].describe(cF[UF])}`);
        null !== mF && OF.push(`${JF[mF].name}: ${JF[mF].description}`);
        return lF.push(...OF), {
          id: vF(FF),
          parts: FF,
          baseSword: XF[wF].baseSword,
          displayName: zF,
          lore: BF,
          properties: lF,
          effects: OF,
          named: hF,
          damageMultiplier: nF,
          cooldownMultiplier: IF,
          knockbackMultiplier: DF,
          reachBonus: WF,
          damageReduction: KF,
          traits: cF,
          ability: mF,
          coalCost: oF,
          enchantmentTier: SF,
          powerMultiplier: RF(nF / IF)
        }
      }(EF, null !== (LF = yF[VF]) && void 0 !== LF ? LF : {});
      return yF === GF && MF.set(VF, eF), eF
    }

    function aF(FF, LF) {
      return "Blade" === LF ? FF.blade : "Guard" === LF ? FF.guard : FF.handle
    }

    function RF(FF) {
      return Math.round(100 * FF) / 100
    }

    function qF(FF) {
      return `${Math.round(100*FF)}%`
    }

    function gF(FF) {
      return `${FF>=0?"+":""}${qF(FF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);