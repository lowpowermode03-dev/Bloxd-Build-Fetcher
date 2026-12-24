export const id = 103;
export const ids = [103];
export const modules = {
  10152: (ii, ui, Ui) => {
    if (Ui.d(ui, {
        b: () => Gi,
        e: () => Ri,
        i: () => mi,
        k: () => Wi,
        n: () => Oi,
        o: () => zi
      }), 55 == Ui.j) var ei = Ui(10161);
    const Ri = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Wi = ["Blade", "Guard", "Handle"],
      mi = {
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
      li = 4,
      Gi = "Coal",
      Ii = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      vi = 1.15,
      Si = 1.35,
      Pi = .06,
      Di = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ii => `${qi(.06*ii)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ii => `Mobs you slay drop ${Math.round(4*ii)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ii => `${qi(.12*ii)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ii => `+${qi(.2*ii)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ii => `${qi(.15*ii)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ii => `Heal ${qi(.06*ii)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ii => `${qi(.1*ii)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Zi = {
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
      Xi = 55 == Ui.j ? ei.d : null,
      Qi = "skyblock:forged:";

    function zi(ii, ui) {
      return `${ii} ${ui}`
    }
    Ri.flatMap((ii => Wi.map((ui => zi(ii, ui)))));

    function Yi(ii) {
      let {
        blade: ui,
        guard: Ui,
        handle: ei
      } = ii;
      return `${Qi}${ui.toLowerCase()}-${Ui.toLowerCase()}-${ei.toLowerCase()}`
    }

    function di(ii) {
      if (! function(ii) {
          return "string" === typeof ii && ii.startsWith(Qi)
        }(ii)) return null;
      const ui = ii.slice(Qi.length).split("-").map((ii => Ri.find((ui => ui.toLowerCase() === ii))));
      return 3 !== ui.length || ui.includes(void 0) ? null : {
        blade: ui[0],
        guard: ui[1],
        handle: ui[2]
      }
    }
    const si = new Map;

    function Oi(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xi;
      const ei = "string" === typeof ii ? di(ii) : ii;
      if (null === ei) return null;
      const Ri = Yi(ei),
        Gi = Ui === Xi ? si.get(Ri) : void 0;
      if (void 0 !== Gi) return Gi;
      const Qi = function(ii, ui) {
        var Ui, ei, Ri, Gi, Xi, Qi, zi, di, si;
        const {
          blade: Oi,
          guard: ri,
          handle: ki
        } = ii, ji = mi, ni = Oi === ri && ri === ki, Vi = Ti((1 + ji[Oi].bladeDamage) * (ni ? 1 + Pi : 1)), Hi = null !== (Ui = ui.damageMultiplier) && void 0 !== Ui ? Ui : Vi, Ei = null !== (ei = ui.cooldownMultiplier) && void 0 !== ei ? ei : ji[ki].handleCooldown, fi = null !== (Ri = ui.knockbackMultiplier) && void 0 !== Ri ? Ri : Ti(1 + ji[ki].handleKnockback), Ni = null !== (Gi = ui.reachBonus) && void 0 !== Gi ? Gi : ji[ki].handleReach, yi = null !== (Xi = ui.damageReduction) && void 0 !== Xi ? Xi : ji[ri].guardReduction, Ki = null !== (Qi = ui.traits) && void 0 !== Qi ? Qi : function(ii) {
          const ui = {},
            Ui = {};
          for (const li of Wi) {
            var ei, Ri;
            const Wi = mi[ti(ii, li)].trait;
            null !== Wi && (ui[Wi] = (null !== (ei = ui[Wi]) && void 0 !== ei ? ei : 0) + Ii[li], Ui[Wi] = (null !== (Ri = Ui[Wi]) && void 0 !== Ri ? Ri : 0) + 1)
          }
          for (const Wi of Object.keys(ui)) {
            const ii = 3 === Ui[Wi] ? Si : 2 === Ui[Wi] ? vi : 1;
            ui[Wi] = Ti(ui[Wi] * ii)
          }
          return ui
        }(ii), ci = null !== (zi = ui.ability) && void 0 !== zi ? zi : null, oi = void 0 !== ui.name, Fi = null !== (di = ui.name) && void 0 !== di ? di : ni ? `Pure ${Oi} Sword` : `${ji[ri].epithet} ${Oi} Sword`, xi = null !== (si = ui.lore) && void 0 !== si ? si : `Forged by the Forge Mother from a ${Oi.toLowerCase()} blade, ${ri.toLowerCase()} guard and ${ki.toLowerCase()} handle.`, ai = function(ii) {
          let {
            blade: ui,
            guard: Ui,
            handle: ei
          } = ii;
          const Ri = mi;
          return li * (Ri[ui].value + Ri[Ui].value + Ri[ei].value)
        }(ii), Ai = ji[Oi].value + ji[ri].value + ji[ki].value, Mi = oi ? "Tier 5" : Ai <= 4 ? "Tier 1" : Ai <= 8 ? "Tier 2" : Ai <= 14 ? "Tier 3" : Ai <= 22 ? "Tier 4" : "Tier 5", bi = [];
        1 !== Hi && bi.push(`${gi(Hi-1)} damage`);
        1 !== Ei && bi.push(`${qi(1/Ei-1)} faster strikes`);
        1 !== fi && bi.push(`${gi(fi-1)} knockback`);
        Ni > 0 && bi.push(`+${Ni} reach`);
        yi > 0 && bi.push(`${qi(yi)} less damage taken while held`);
        const Ji = [];
        for (const Wi of Object.keys(Ki)) Ji.push(`${Di[Wi].name}: ${Di[Wi].describe(Ki[Wi])}`);
        null !== ci && Ji.push(`${Zi[ci].name}: ${Zi[ci].description}`);
        return bi.push(...Ji), {
          id: Yi(ii),
          parts: ii,
          baseSword: ji[Oi].baseSword,
          displayName: Fi,
          lore: xi,
          properties: bi,
          effects: Ji,
          named: oi,
          damageMultiplier: Hi,
          cooldownMultiplier: Ei,
          knockbackMultiplier: fi,
          reachBonus: Ni,
          damageReduction: yi,
          traits: Ki,
          ability: ci,
          coalCost: ai,
          enchantmentTier: Mi,
          powerMultiplier: Ti(Hi / Ei)
        }
      }(ei, null !== (ui = Ui[Ri]) && void 0 !== ui ? ui : {});
      return Ui === Xi && si.set(Ri, Qi), Qi
    }

    function ti(ii, ui) {
      return "Blade" === ui ? ii.blade : "Guard" === ui ? ii.guard : ii.handle
    }

    function Ti(ii) {
      return Math.round(100 * ii) / 100
    }

    function qi(ii) {
      return `${Math.round(100*ii)}%`
    }

    function gi(ii) {
      return `${ii>=0?"+":""}${qi(ii)}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);