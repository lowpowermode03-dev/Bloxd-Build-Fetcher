export const id = 180;
export const ids = [180];
export const modules = {
  43989: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      getBlockFaces: () => AU,
      getBlockTextureUrl: () => nU,
      getIngameIconUrl: () => VU,
      getItemIconUrl: () => KU,
      getItemTextureUrl: () => MU,
      getParticleTextureUrl: () => bU
    });
    var EU = aU(10695),
      cU = aU(10602),
      XU = aU(14441),
      dU = aU(6955);
    const HU = new Set,
      sU = new Set;
    let hU = null;

    function DU(UU) {
      HU.has(UU) || (HU.add(UU), sU.add(UU), hU ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${sU.size} names`, [...sU]), sU.clear(), hU = null
      }), 1e3))
    }

    function vU(UU, pU) {
      try {
        return (0, XU.getDefaultTexture)(UU, pU).url
      } catch {
        return DU(UU), null
      }
    }

    function AU(UU) {
      var pU, aU;
      const XU = cU.i[UU];
      if (!XU || XU.itemTexture || !XU.textureInfo) return null;
      const {
        textureInfo: HU,
        texturePerSide: sU
      } = XU, hU = UU => {
        return "string" === typeof(pU = sU && Array.isArray(HU) ? HU[sU[UU]] : HU) ? vU(pU, dU.h.BLOCK) : pU && "object" === typeof pU && "animTextures" in pU ? vU((0, EU.i)(pU), dU.h.BLOCK) : null;
        var pU
      }, DU = hU(2);
      return DU ? {
        top: DU,
        left: null !== (pU = hU(4)) && void 0 !== pU ? pU : DU,
        right: null !== (aU = hU(0)) && void 0 !== aU ? aU : DU
      } : null
    }

    function nU(UU) {
      return vU(UU.replace(/\.png$/, ""), dU.h.BLOCK)
    }

    function MU(UU) {
      var pU;
      const aU = cU.i[UU];
      return vU(null !== (pU = null === aU || void 0 === aU ? void 0 : aU.itemTexture) && void 0 !== pU ? pU : "string" === typeof(null === aU || void 0 === aU ? void 0 : aU.textureInfo) ? aU.textureInfo : UU, dU.h.ITEM)
    }

    function KU(UU) {
      var pU, aU;
      return cU.i[UU] ? null !== (pU = null === (aU = AU(UU)) || void 0 === aU ? void 0 : aU.top) && void 0 !== pU ? pU : MU(UU) : null
    }

    function VU(UU) {
      return vU(UU, dU.h.ICON)
    }

    function bU(UU) {
      try {
        return Object(function() {
          var UU = new Error("Cannot find module 'undefined'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        }())
      } catch {
        return DU(UU), null
      }
    }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
for (const UU in modules) Object.freeze(modules[UU]);