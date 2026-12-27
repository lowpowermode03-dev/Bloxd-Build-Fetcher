export const id = 178;
export const ids = [178];
export const modules = {
  43537: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      getBlockFaces: () => CZ,
      getBlockTextureUrl: () => KZ,
      getIngameIconUrl: () => qZ,
      getItemIconUrl: () => uZ,
      getItemTextureUrl: () => vZ,
      getParticleTextureUrl: () => zZ
    });
    var aZ = QZ(10337),
      sZ = QZ(10260),
      GZ = QZ(14003),
      pZ = QZ(6565);
    const yZ = new Set,
      rZ = new Set;
    let NZ = null;

    function gZ(ZZ) {
      yZ.has(ZZ) || (yZ.add(ZZ), rZ.add(ZZ), NZ ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${rZ.size} names`, [...rZ]), rZ.clear(), NZ = null
      }), 1e3))
    }

    function IZ(ZZ, fZ) {
      try {
        return (0, GZ.getDefaultTexture)(ZZ, fZ).url
      } catch {
        return gZ(ZZ), null
      }
    }

    function CZ(ZZ) {
      var fZ, QZ;
      const GZ = sZ.e[ZZ];
      if (!GZ || GZ.itemTexture || !GZ.textureInfo) return null;
      const {
        textureInfo: yZ,
        texturePerSide: rZ
      } = GZ, NZ = ZZ => {
        return "string" === typeof(fZ = rZ && Array.isArray(yZ) ? yZ[rZ[ZZ]] : yZ) ? IZ(fZ, pZ.f.BLOCK) : fZ && "object" === typeof fZ && "animTextures" in fZ ? IZ((0, aZ.e)(fZ), pZ.f.BLOCK) : null;
        var fZ
      }, gZ = NZ(2);
      return gZ ? {
        top: gZ,
        left: null !== (fZ = NZ(4)) && void 0 !== fZ ? fZ : gZ,
        right: null !== (QZ = NZ(0)) && void 0 !== QZ ? QZ : gZ
      } : null
    }

    function KZ(ZZ) {
      return IZ(ZZ.replace(/\.png$/, ""), pZ.f.BLOCK)
    }

    function vZ(ZZ) {
      var fZ;
      const QZ = sZ.e[ZZ];
      return IZ(null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.itemTexture) && void 0 !== fZ ? fZ : "string" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.textureInfo) ? QZ.textureInfo : ZZ, pZ.f.ITEM)
    }

    function uZ(ZZ) {
      var fZ, QZ;
      return sZ.e[ZZ] ? null !== (fZ = null === (QZ = CZ(ZZ)) || void 0 === QZ ? void 0 : QZ.top) && void 0 !== fZ ? fZ : vZ(ZZ) : null
    }

    function qZ(ZZ) {
      return IZ(ZZ, pZ.f.ICON)
    }

    function zZ(ZZ) {
      try {
        return Object(function() {
          var ZZ = new Error("Cannot find module 'undefined'");
          throw ZZ.code = "MODULE_NOT_FOUND", ZZ
        }())
      } catch {
        return gZ(ZZ), null
      }
    }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);