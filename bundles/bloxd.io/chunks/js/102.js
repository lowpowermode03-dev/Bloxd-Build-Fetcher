export const id = 102;
export const ids = [102];
export const modules = {
  9946: (VV, GV, FV) => {
    if (FV.d(GV, {
        b: () => yV,
        c: () => iV,
        e: () => fV,
        f: () => lV,
        i: () => OV,
        m: () => gV
      }), 54 == FV.j) var kV = FV(9951);
    const iV = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      lV = ["Blade", "Guard", "Handle"],
      fV = {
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
      KV = 4,
      yV = "Coal",
      IV = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      dV = 1.15,
      XV = 1.35,
      MV = .06,
      LV = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: VV => `${AV(.06*VV)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: VV => `Mobs you slay drop ${Math.round(4*VV)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: VV => `${AV(.12*VV)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: VV => `+${AV(.2*VV)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: VV => `${AV(.15*VV)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: VV => `Heal ${AV(.06*VV)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: VV => `${AV(.1*VV)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      jV = {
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
      RV = 54 == FV.j ? kV.d : null,
      eV = "skyblock:forged:";

    function gV(VV, GV) {
      return `${VV} ${GV}`
    }
    iV.flatMap((VV => lV.map((GV => gV(VV, GV)))));

    function YV(VV) {
      let {
        blade: GV,
        guard: FV,
        handle: kV
      } = VV;
      return `${eV}${GV.toLowerCase()}-${FV.toLowerCase()}-${kV.toLowerCase()}`
    }

    function wV(VV) {
      if (! function(VV) {
          return "string" === typeof VV && VV.startsWith(eV)
        }(VV)) return null;
      const GV = VV.slice(eV.length).split("-").map((VV => iV.find((GV => GV.toLowerCase() === VV))));
      return 3 !== GV.length || GV.includes(void 0) ? null : {
        blade: GV[0],
        guard: GV[1],
        handle: GV[2]
      }
    }
    const oV = new Map;

    function OV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RV;
      const kV = "string" === typeof VV ? wV(VV) : VV;
      if (null === kV) return null;
      const iV = YV(kV),
        yV = FV === RV ? oV.get(iV) : void 0;
      if (void 0 !== yV) return yV;
      const eV = function(VV, GV) {
        var FV, kV, iV, yV, RV, eV, gV, wV, oV;
        const {
          blade: OV,
          guard: cV,
          handle: pV
        } = VV, aV = fV, BV = OV === cV && cV === pV, mV = qV((1 + aV[OV].bladeDamage) * (BV ? 1 + MV : 1)), DV = null !== (FV = GV.damageMultiplier) && void 0 !== FV ? FV : mV, CV = null !== (kV = GV.cooldownMultiplier) && void 0 !== kV ? kV : aV[pV].handleCooldown, UV = null !== (iV = GV.knockbackMultiplier) && void 0 !== iV ? iV : qV(1 + aV[pV].handleKnockback), JV = null !== (yV = GV.reachBonus) && void 0 !== yV ? yV : aV[pV].handleReach, EV = null !== (RV = GV.damageReduction) && void 0 !== RV ? RV : aV[cV].guardReduction, uV = null !== (eV = GV.traits) && void 0 !== eV ? eV : function(VV) {
          const GV = {},
            FV = {};
          for (const KV of lV) {
            var kV, iV;
            const lV = fV[tV(VV, KV)].trait;
            null !== lV && (GV[lV] = (null !== (kV = GV[lV]) && void 0 !== kV ? kV : 0) + IV[KV], FV[lV] = (null !== (iV = FV[lV]) && void 0 !== iV ? iV : 0) + 1)
          }
          for (const lV of Object.keys(GV)) {
            const VV = 3 === FV[lV] ? XV : 2 === FV[lV] ? dV : 1;
            GV[lV] = qV(GV[lV] * VV)
          }
          return GV
        }(VV), rV = null !== (gV = GV.ability) && void 0 !== gV ? gV : null, ZV = void 0 !== GV.name, WV = null !== (wV = GV.name) && void 0 !== wV ? wV : BV ? `Pure ${OV} Sword` : `${aV[cV].epithet} ${OV} Sword`, vV = null !== (oV = GV.lore) && void 0 !== oV ? oV : `Forged by the Forge Mother from a ${OV.toLowerCase()} blade, ${cV.toLowerCase()} guard and ${pV.toLowerCase()} handle.`, SV = function(VV) {
          let {
            blade: GV,
            guard: FV,
            handle: kV
          } = VV;
          const iV = fV;
          return KV * (iV[GV].value + iV[FV].value + iV[kV].value)
        }(VV), PV = aV[OV].value + aV[cV].value + aV[pV].value, HV = ZV ? "Tier 5" : PV <= 4 ? "Tier 1" : PV <= 8 ? "Tier 2" : PV <= 14 ? "Tier 3" : PV <= 22 ? "Tier 4" : "Tier 5", nV = [];
        1 !== DV && nV.push(`${TV(DV-1)} damage`);
        1 !== CV && nV.push(`${AV(1/CV-1)} faster strikes`);
        1 !== UV && nV.push(`${TV(UV-1)} knockback`);
        JV > 0 && nV.push(`+${JV} reach`);
        EV > 0 && nV.push(`${AV(EV)} less damage taken while held`);
        const xV = [];
        for (const lV of Object.keys(uV)) xV.push(`${LV[lV].name}: ${LV[lV].describe(uV[lV])}`);
        null !== rV && xV.push(`${jV[rV].name}: ${jV[rV].description}`);
        return nV.push(...xV), {
          id: YV(VV),
          parts: VV,
          baseSword: aV[OV].baseSword,
          displayName: WV,
          lore: vV,
          properties: nV,
          effects: xV,
          named: ZV,
          damageMultiplier: DV,
          cooldownMultiplier: CV,
          knockbackMultiplier: UV,
          reachBonus: JV,
          damageReduction: EV,
          traits: uV,
          ability: rV,
          coalCost: SV,
          enchantmentTier: HV,
          powerMultiplier: qV(DV / CV)
        }
      }(kV, null !== (GV = FV[iV]) && void 0 !== GV ? GV : {});
      return FV === RV && oV.set(iV, eV), eV
    }

    function tV(VV, GV) {
      return "Blade" === GV ? VV.blade : "Guard" === GV ? VV.guard : VV.handle
    }

    function qV(VV) {
      return Math.round(100 * VV) / 100
    }

    function AV(VV) {
      return `${Math.round(100*VV)}%`
    }

    function TV(VV) {
      return `${VV>=0?"+":""}${AV(VV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);