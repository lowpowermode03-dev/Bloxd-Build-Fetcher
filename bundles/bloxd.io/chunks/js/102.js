export const id = 102;
export const ids = [102];
export const modules = {
  9676: (II, LI, eI) => {
    if (eI.d(LI, {
        c: () => fI,
        f: () => XI,
        g: () => KI,
        h: () => aI,
        j: () => dI,
        n: () => BI
      }), 54 == eI.j) var AI = eI(9678);
    const XI = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      aI = ["Blade", "Guard", "Handle"],
      KI = {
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
      SI = 4,
      fI = "Coal",
      GI = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      uI = 1.15,
      yI = 1.35,
      TI = .06,
      HI = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: II => `${mI(.06*II)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: II => `Mobs you slay drop ${Math.round(4*II)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: II => `${mI(.12*II)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: II => `+${mI(.2*II)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: II => `${mI(.15*II)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: II => `Heal ${mI(.06*II)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: II => `${mI(.1*II)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      vI = {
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
      cI = 54 == eI.j ? AI.e : null,
      JI = "skyblock:forged:";

    function BI(II, LI) {
      return `${II} ${LI}`
    }
    XI.flatMap((II => aI.map((LI => BI(II, LI)))));

    function hI(II) {
      let {
        blade: LI,
        guard: eI,
        handle: AI
      } = II;
      return `${JI}${LI.toLowerCase()}-${eI.toLowerCase()}-${AI.toLowerCase()}`
    }

    function pI(II) {
      if (! function(II) {
          return "string" === typeof II && II.startsWith(JI)
        }(II)) return null;
      const LI = II.slice(JI.length).split("-").map((II => XI.find((LI => LI.toLowerCase() === II))));
      return 3 !== LI.length || LI.includes(void 0) ? null : {
        blade: LI[0],
        guard: LI[1],
        handle: LI[2]
      }
    }
    const zI = new Map;

    function dI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI;
      const AI = "string" === typeof II ? pI(II) : II;
      if (null === AI) return null;
      const XI = hI(AI),
        fI = eI === cI ? zI.get(XI) : void 0;
      if (void 0 !== fI) return fI;
      const JI = function(II, LI) {
        var eI, AI, XI, fI, cI, JI, BI, pI, zI;
        const {
          blade: dI,
          guard: sI,
          handle: WI
        } = II, FI = KI, lI = dI === sI && sI === WI, nI = wI((1 + FI[dI].bladeDamage) * (lI ? 1 + TI : 1)), DI = null !== (eI = LI.damageMultiplier) && void 0 !== eI ? eI : nI, OI = null !== (AI = LI.cooldownMultiplier) && void 0 !== AI ? AI : FI[WI].handleCooldown, MI = null !== (XI = LI.knockbackMultiplier) && void 0 !== XI ? XI : wI(1 + FI[WI].handleKnockback), NI = null !== (fI = LI.reachBonus) && void 0 !== fI ? fI : FI[WI].handleReach, ZI = null !== (cI = LI.damageReduction) && void 0 !== cI ? cI : FI[sI].guardReduction, jI = null !== (JI = LI.traits) && void 0 !== JI ? JI : function(II) {
          const LI = {},
            eI = {};
          for (const SI of aI) {
            var AI, XI;
            const aI = KI[CI(II, SI)].trait;
            null !== aI && (LI[aI] = (null !== (AI = LI[aI]) && void 0 !== AI ? AI : 0) + GI[SI], eI[aI] = (null !== (XI = eI[aI]) && void 0 !== XI ? XI : 0) + 1)
          }
          for (const aI of Object.keys(LI)) {
            const II = 3 === eI[aI] ? yI : 2 === eI[aI] ? uI : 1;
            LI[aI] = wI(LI[aI] * II)
          }
          return LI
        }(II), QI = null !== (BI = LI.ability) && void 0 !== BI ? BI : null, iI = void 0 !== LI.name, VI = null !== (pI = LI.name) && void 0 !== pI ? pI : lI ? `Pure ${dI} Sword` : `${FI[sI].epithet} ${dI} Sword`, EI = null !== (zI = LI.lore) && void 0 !== zI ? zI : `Forged by the Forge Mother from a ${dI.toLowerCase()} blade, ${sI.toLowerCase()} guard and ${WI.toLowerCase()} handle.`, xI = function(II) {
          let {
            blade: LI,
            guard: eI,
            handle: AI
          } = II;
          const XI = KI;
          return SI * (XI[LI].value + XI[eI].value + XI[AI].value)
        }(II), YI = FI[dI].value + FI[sI].value + FI[WI].value, rI = iI ? "Tier 5" : YI <= 4 ? "Tier 1" : YI <= 8 ? "Tier 2" : YI <= 14 ? "Tier 3" : YI <= 22 ? "Tier 4" : "Tier 5", RI = [];
        1 !== DI && RI.push(`${UI(DI-1)} damage`);
        1 !== OI && RI.push(`${mI(1/OI-1)} faster strikes`);
        1 !== MI && RI.push(`${UI(MI-1)} knockback`);
        NI > 0 && RI.push(`+${NI} reach`);
        ZI > 0 && RI.push(`${mI(ZI)} less damage taken while held`);
        const qI = [];
        for (const aI of Object.keys(jI)) qI.push(`${HI[aI].name}: ${HI[aI].describe(jI[aI])}`);
        null !== QI && qI.push(`${vI[QI].name}: ${vI[QI].description}`);
        return RI.push(...qI), {
          id: hI(II),
          parts: II,
          baseSword: FI[dI].baseSword,
          displayName: VI,
          lore: EI,
          properties: RI,
          effects: qI,
          named: iI,
          damageMultiplier: DI,
          cooldownMultiplier: OI,
          knockbackMultiplier: MI,
          reachBonus: NI,
          damageReduction: ZI,
          traits: jI,
          ability: QI,
          coalCost: xI,
          enchantmentTier: rI,
          powerMultiplier: wI(DI / OI)
        }
      }(AI, null !== (LI = eI[XI]) && void 0 !== LI ? LI : {});
      return eI === cI && zI.set(XI, JI), JI
    }

    function CI(II, LI) {
      return "Blade" === LI ? II.blade : "Guard" === LI ? II.guard : II.handle
    }

    function wI(II) {
      return Math.round(100 * II) / 100
    }

    function mI(II) {
      return `${Math.round(100*II)}%`
    }

    function UI(II) {
      return `${II>=0?"+":""}${mI(II)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);