export const id = 103;
export const ids = [103];
export const modules = {
  10391: (ZZ, fZ, QZ) => {
    if (QZ.d(fZ, {
        c: () => rZ,
        f: () => sZ,
        j: () => pZ,
        k: () => GZ,
        l: () => JZ,
        n: () => zZ
      }), 55 == QZ.j) var aZ = QZ(10393);
    const sZ = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      GZ = ["Blade", "Guard", "Handle"],
      pZ = {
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
      yZ = 4,
      rZ = "Coal",
      NZ = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      gZ = 1.15,
      IZ = 1.35,
      CZ = .06,
      KZ = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ZZ => `${AZ(.06*ZZ)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ZZ => `Mobs you slay drop ${Math.round(4*ZZ)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ZZ => `${AZ(.12*ZZ)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ZZ => `+${AZ(.2*ZZ)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ZZ => `${AZ(.15*ZZ)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ZZ => `Heal ${AZ(.06*ZZ)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ZZ => `${AZ(.1*ZZ)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      vZ = {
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
      uZ = 55 == QZ.j ? aZ.b : null,
      qZ = "skyblock:forged:";

    function zZ(ZZ, fZ) {
      return `${ZZ} ${fZ}`
    }
    sZ.flatMap((ZZ => GZ.map((fZ => zZ(ZZ, fZ)))));

    function hZ(ZZ) {
      let {
        blade: fZ,
        guard: QZ,
        handle: aZ
      } = ZZ;
      return `${qZ}${fZ.toLowerCase()}-${QZ.toLowerCase()}-${aZ.toLowerCase()}`
    }

    function oZ(ZZ) {
      if (! function(ZZ) {
          return "string" === typeof ZZ && ZZ.startsWith(qZ)
        }(ZZ)) return null;
      const fZ = ZZ.slice(qZ.length).split("-").map((ZZ => sZ.find((fZ => fZ.toLowerCase() === ZZ))));
      return 3 !== fZ.length || fZ.includes(void 0) ? null : {
        blade: fZ[0],
        guard: fZ[1],
        handle: fZ[2]
      }
    }
    const nZ = new Map;

    function JZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uZ;
      const aZ = "string" === typeof ZZ ? oZ(ZZ) : ZZ;
      if (null === aZ) return null;
      const sZ = hZ(aZ),
        rZ = QZ === uZ ? nZ.get(sZ) : void 0;
      if (void 0 !== rZ) return rZ;
      const qZ = function(ZZ, fZ) {
        var QZ, aZ, sZ, rZ, uZ, qZ, zZ, oZ, nZ;
        const {
          blade: JZ,
          guard: SZ,
          handle: LZ
        } = ZZ, eZ = pZ, MZ = JZ === SZ && SZ === LZ, XZ = bZ((1 + eZ[JZ].bladeDamage) * (MZ ? 1 + CZ : 1)), dZ = null !== (QZ = fZ.damageMultiplier) && void 0 !== QZ ? QZ : XZ, EZ = null !== (aZ = fZ.cooldownMultiplier) && void 0 !== aZ ? aZ : eZ[LZ].handleCooldown, tZ = null !== (sZ = fZ.knockbackMultiplier) && void 0 !== sZ ? sZ : bZ(1 + eZ[LZ].handleKnockback), iZ = null !== (rZ = fZ.reachBonus) && void 0 !== rZ ? rZ : eZ[LZ].handleReach, HZ = null !== (uZ = fZ.damageReduction) && void 0 !== uZ ? uZ : eZ[SZ].guardReduction, PZ = null !== (qZ = fZ.traits) && void 0 !== qZ ? qZ : function(ZZ) {
          const fZ = {},
            QZ = {};
          for (const yZ of GZ) {
            var aZ, sZ;
            const GZ = pZ[cZ(ZZ, yZ)].trait;
            null !== GZ && (fZ[GZ] = (null !== (aZ = fZ[GZ]) && void 0 !== aZ ? aZ : 0) + NZ[yZ], QZ[GZ] = (null !== (sZ = QZ[GZ]) && void 0 !== sZ ? sZ : 0) + 1)
          }
          for (const GZ of Object.keys(fZ)) {
            const ZZ = 3 === QZ[GZ] ? IZ : 2 === QZ[GZ] ? gZ : 1;
            fZ[GZ] = bZ(fZ[GZ] * ZZ)
          }
          return fZ
        }(ZZ), UZ = null !== (zZ = fZ.ability) && void 0 !== zZ ? zZ : null, kZ = void 0 !== fZ.name, VZ = null !== (oZ = fZ.name) && void 0 !== oZ ? oZ : MZ ? `Pure ${JZ} Sword` : `${eZ[SZ].epithet} ${JZ} Sword`, DZ = null !== (nZ = fZ.lore) && void 0 !== nZ ? nZ : `Forged by the Forge Mother from a ${JZ.toLowerCase()} blade, ${SZ.toLowerCase()} guard and ${LZ.toLowerCase()} handle.`, YZ = function(ZZ) {
          let {
            blade: fZ,
            guard: QZ,
            handle: aZ
          } = ZZ;
          const sZ = pZ;
          return yZ * (sZ[fZ].value + sZ[QZ].value + sZ[aZ].value)
        }(ZZ), OZ = eZ[JZ].value + eZ[SZ].value + eZ[LZ].value, FZ = kZ ? "Tier 5" : OZ <= 4 ? "Tier 1" : OZ <= 8 ? "Tier 2" : OZ <= 14 ? "Tier 3" : OZ <= 22 ? "Tier 4" : "Tier 5", TZ = [];
        1 !== dZ && TZ.push(`${WZ(dZ-1)} damage`);
        1 !== EZ && TZ.push(`${AZ(1/EZ-1)} faster strikes`);
        1 !== tZ && TZ.push(`${WZ(tZ-1)} knockback`);
        iZ > 0 && TZ.push(`+${iZ} reach`);
        HZ > 0 && TZ.push(`${AZ(HZ)} less damage taken while held`);
        const RZ = [];
        for (const GZ of Object.keys(PZ)) RZ.push(`${KZ[GZ].name}: ${KZ[GZ].describe(PZ[GZ])}`);
        null !== UZ && RZ.push(`${vZ[UZ].name}: ${vZ[UZ].description}`);
        return TZ.push(...RZ), {
          id: hZ(ZZ),
          parts: ZZ,
          baseSword: eZ[JZ].baseSword,
          displayName: VZ,
          lore: DZ,
          properties: TZ,
          effects: RZ,
          named: kZ,
          damageMultiplier: dZ,
          cooldownMultiplier: EZ,
          knockbackMultiplier: tZ,
          reachBonus: iZ,
          damageReduction: HZ,
          traits: PZ,
          ability: UZ,
          coalCost: YZ,
          enchantmentTier: FZ,
          powerMultiplier: bZ(dZ / EZ)
        }
      }(aZ, null !== (fZ = QZ[sZ]) && void 0 !== fZ ? fZ : {});
      return QZ === uZ && nZ.set(sZ, qZ), qZ
    }

    function cZ(ZZ, fZ) {
      return "Blade" === fZ ? ZZ.blade : "Guard" === fZ ? ZZ.guard : ZZ.handle
    }

    function bZ(ZZ) {
      return Math.round(100 * ZZ) / 100
    }

    function AZ(ZZ) {
      return `${Math.round(100*ZZ)}%`
    }

    function WZ(ZZ) {
      return `${ZZ>=0?"+":""}${AZ(ZZ)}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);