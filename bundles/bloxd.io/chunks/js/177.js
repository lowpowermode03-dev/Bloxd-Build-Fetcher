export const id = 177;
export const ids = [177];
export const modules = {
  42988: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      getBlockFaces: () => MV,
      getBlockTextureUrl: () => LV,
      getIngameIconUrl: () => eV,
      getItemIconUrl: () => RV,
      getItemTextureUrl: () => jV,
      getParticleTextureUrl: () => gV
    });
    var kV = FV(9874),
      iV = FV(9791),
      lV = FV(13530),
      fV = FV(6152);
    const KV = new Set,
      yV = new Set;
    let IV = null;

    function dV(VV) {
      KV.has(VV) || (KV.add(VV), yV.add(VV), IV ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${yV.size} names`, [...yV]), yV.clear(), IV = null
      }), 1e3))
    }

    function XV(VV, GV) {
      try {
        return (0, lV.getDefaultTexture)(VV, GV).url
      } catch {
        return dV(VV), null
      }
    }

    function MV(VV) {
      var GV, FV;
      const lV = iV.m[VV];
      if (!lV || lV.itemTexture || !lV.textureInfo) return null;
      const {
        textureInfo: KV,
        texturePerSide: yV
      } = lV, IV = VV => {
        return "string" === typeof(GV = yV && Array.isArray(KV) ? KV[yV[VV]] : KV) ? XV(GV, fV.f.BLOCK) : GV && "object" === typeof GV && "animTextures" in GV ? XV((0, kV.i)(GV), fV.f.BLOCK) : null;
        var GV
      }, dV = IV(2);
      return dV ? {
        top: dV,
        left: null !== (GV = IV(4)) && void 0 !== GV ? GV : dV,
        right: null !== (FV = IV(0)) && void 0 !== FV ? FV : dV
      } : null
    }

    function LV(VV) {
      return XV(VV.replace(/\.png$/, ""), fV.f.BLOCK)
    }

    function jV(VV) {
      var GV;
      const FV = iV.m[VV];
      return XV(null !== (GV = null === FV || void 0 === FV ? void 0 : FV.itemTexture) && void 0 !== GV ? GV : "string" === typeof(null === FV || void 0 === FV ? void 0 : FV.textureInfo) ? FV.textureInfo : VV, fV.f.ITEM)
    }

    function RV(VV) {
      var GV, FV;
      return iV.m[VV] ? null !== (GV = null === (FV = MV(VV)) || void 0 === FV ? void 0 : FV.top) && void 0 !== GV ? GV : jV(VV) : null
    }

    function eV(VV) {
      return XV(VV, fV.f.ICON)
    }

    function gV(VV) {
      try {
        return Object(function() {
          var VV = new Error("Cannot find module 'undefined'");
          throw VV.code = "MODULE_NOT_FOUND", VV
        }())
      } catch {
        return dV(VV), null
      }
    }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
for (const VV in modules) Object.freeze(modules[VV]);