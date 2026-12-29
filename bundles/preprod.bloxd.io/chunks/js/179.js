export const id = 179;
export const ids = [179];
export const modules = {
  43419: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      getBlockFaces: () => Wh,
      getBlockTextureUrl: () => Th,
      getIngameIconUrl: () => fh,
      getItemIconUrl: () => th,
      getItemTextureUrl: () => Hh,
      getParticleTextureUrl: () => Xh
    });
    var xh = Bh(10368),
      Vh = Bh(10283),
      kh = Bh(14200),
      Oh = Bh(6658);
    const vh = new Set,
      Zh = new Set;
    let Rh = null;

    function nh(hh) {
      vh.has(hh) || (vh.add(hh), Zh.add(hh), Rh ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${Zh.size} names`, [...Zh]), Zh.clear(), Rh = null
      }), 1e3))
    }

    function oh(hh, bh) {
      try {
        return (0, kh.getDefaultTexture)(hh, bh).url
      } catch {
        return nh(hh), null
      }
    }

    function Wh(hh) {
      var bh, Bh;
      const kh = Vh.f[hh];
      if (!kh || kh.itemTexture || !kh.textureInfo) return null;
      const {
        textureInfo: vh,
        texturePerSide: Zh
      } = kh, Rh = hh => {
        return "string" === typeof(bh = Zh && Array.isArray(vh) ? vh[Zh[hh]] : vh) ? oh(bh, Oh.i.BLOCK) : bh && "object" === typeof bh && "animTextures" in bh ? oh((0, xh.g)(bh), Oh.i.BLOCK) : null;
        var bh
      }, nh = Rh(2);
      return nh ? {
        top: nh,
        left: null !== (bh = Rh(4)) && void 0 !== bh ? bh : nh,
        right: null !== (Bh = Rh(0)) && void 0 !== Bh ? Bh : nh
      } : null
    }

    function Th(hh) {
      return oh(hh.replace(/\.png$/, ""), Oh.i.BLOCK)
    }

    function Hh(hh) {
      var bh;
      const Bh = Vh.f[hh];
      return oh(null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.itemTexture) && void 0 !== bh ? bh : "string" === typeof(null === Bh || void 0 === Bh ? void 0 : Bh.textureInfo) ? Bh.textureInfo : hh, Oh.i.ITEM)
    }

    function th(hh) {
      var bh, Bh;
      return Vh.f[hh] ? null !== (bh = null === (Bh = Wh(hh)) || void 0 === Bh ? void 0 : Bh.top) && void 0 !== bh ? bh : Hh(hh) : null
    }

    function fh(hh) {
      return oh(hh, Oh.i.ICON)
    }

    function Xh(hh) {
      try {
        return Object(function() {
          var hh = new Error("Cannot find module 'undefined'");
          throw hh.code = "MODULE_NOT_FOUND", hh
        }())
      } catch {
        return nh(hh), null
      }
    }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
for (const hh in modules) Object.freeze(modules[hh]);