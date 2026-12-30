export const id = 180;
export const ids = [180];
export const modules = {
  43750: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      getBlockFaces: () => yD,
      getBlockTextureUrl: () => SD,
      getIngameIconUrl: () => jD,
      getItemIconUrl: () => FD,
      getItemTextureUrl: () => CD,
      getParticleTextureUrl: () => VD
    });
    var cD = aD(10592),
      mD = aD(10498),
      kD = aD(14320),
      TD = aD(6824);
    const vD = new Set,
      nD = new Set;
    let sD = null;

    function ID(DD) {
      vD.has(DD) || (vD.add(DD), nD.add(DD), sD ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${nD.size} names`, [...nD]), nD.clear(), sD = null
      }), 1e3))
    }

    function uD(DD, ED) {
      try {
        return (0, kD.getDefaultTexture)(DD, ED).url
      } catch {
        return ID(DD), null
      }
    }

    function yD(DD) {
      var ED, aD;
      const kD = mD.i[DD];
      if (!kD || kD.itemTexture || !kD.textureInfo) return null;
      const {
        textureInfo: vD,
        texturePerSide: nD
      } = kD, sD = DD => {
        return "string" === typeof(ED = nD && Array.isArray(vD) ? vD[nD[DD]] : vD) ? uD(ED, TD.f.BLOCK) : ED && "object" === typeof ED && "animTextures" in ED ? uD((0, cD.h)(ED), TD.f.BLOCK) : null;
        var ED
      }, ID = sD(2);
      return ID ? {
        top: ID,
        left: null !== (ED = sD(4)) && void 0 !== ED ? ED : ID,
        right: null !== (aD = sD(0)) && void 0 !== aD ? aD : ID
      } : null
    }

    function SD(DD) {
      return uD(DD.replace(/\.png$/, ""), TD.f.BLOCK)
    }

    function CD(DD) {
      var ED;
      const aD = mD.i[DD];
      return uD(null !== (ED = null === aD || void 0 === aD ? void 0 : aD.itemTexture) && void 0 !== ED ? ED : "string" === typeof(null === aD || void 0 === aD ? void 0 : aD.textureInfo) ? aD.textureInfo : DD, TD.f.ITEM)
    }

    function FD(DD) {
      var ED, aD;
      return mD.i[DD] ? null !== (ED = null === (aD = yD(DD)) || void 0 === aD ? void 0 : aD.top) && void 0 !== ED ? ED : CD(DD) : null
    }

    function jD(DD) {
      return uD(DD, TD.f.ICON)
    }

    function VD(DD) {
      try {
        return Object(function() {
          var DD = new Error("Cannot find module 'undefined'");
          throw DD.code = "MODULE_NOT_FOUND", DD
        }())
      } catch {
        return ID(DD), null
      }
    }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);