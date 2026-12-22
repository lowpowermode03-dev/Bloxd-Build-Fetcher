export const id = 176;
export const ids = [176];
export const modules = {
  43122: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      getBlockFaces: () => AF,
      getBlockTextureUrl: () => CF,
      getIngameIconUrl: () => eF,
      getItemIconUrl: () => GF,
      getItemTextureUrl: () => JF,
      getParticleTextureUrl: () => bF
    });
    var EF = yF(9769),
      VF = yF(9686),
      UF = yF(13485),
      ZF = yF(6153);
    const pF = new Set,
      uF = new Set;
    let HF = null;

    function NF(FF) {
      pF.has(FF) || (pF.add(FF), uF.add(FF), HF ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${uF.size} names`, [...uF]), uF.clear(), HF = null
      }), 1e3))
    }

    function rF(FF, LF) {
      try {
        return (0, UF.getDefaultTexture)(FF, LF).url
      } catch {
        return NF(FF), null
      }
    }

    function AF(FF) {
      var LF, yF;
      const UF = VF.g[FF];
      if (!UF || UF.itemTexture || !UF.textureInfo) return null;
      const {
        textureInfo: pF,
        texturePerSide: uF
      } = UF, HF = FF => {
        return "string" === typeof(LF = uF && Array.isArray(pF) ? pF[uF[FF]] : pF) ? rF(LF, ZF.h.BLOCK) : LF && "object" === typeof LF && "animTextures" in LF ? rF((0, EF.h)(LF), ZF.h.BLOCK) : null;
        var LF
      }, NF = HF(2);
      return NF ? {
        top: NF,
        left: null !== (LF = HF(4)) && void 0 !== LF ? LF : NF,
        right: null !== (yF = HF(0)) && void 0 !== yF ? yF : NF
      } : null
    }

    function CF(FF) {
      return rF(FF.replace(/\.png$/, ""), ZF.h.BLOCK)
    }

    function JF(FF) {
      var LF;
      const yF = VF.g[FF];
      return rF(null !== (LF = null === yF || void 0 === yF ? void 0 : yF.itemTexture) && void 0 !== LF ? LF : "string" === typeof(null === yF || void 0 === yF ? void 0 : yF.textureInfo) ? yF.textureInfo : FF, ZF.h.ITEM)
    }

    function GF(FF) {
      var LF, yF;
      return VF.g[FF] ? null !== (LF = null === (yF = AF(FF)) || void 0 === yF ? void 0 : yF.top) && void 0 !== LF ? LF : JF(FF) : null
    }

    function eF(FF) {
      return rF(FF, ZF.h.ICON)
    }

    function bF(FF) {
      try {
        return Object(function() {
          var FF = new Error("Cannot find module 'undefined'");
          throw FF.code = "MODULE_NOT_FOUND", FF
        }())
      } catch {
        return NF(FF), null
      }
    }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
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
for (const FF in modules) Object.freeze(modules[FF]);