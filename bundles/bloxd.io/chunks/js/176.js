export const id = 176;
export const ids = [176];
export const modules = {
  43021: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      getBlockFaces: () => Mk,
      getBlockTextureUrl: () => nk,
      getIngameIconUrl: () => Uk,
      getItemIconUrl: () => Xk,
      getItemTextureUrl: () => ek,
      getParticleTextureUrl: () => gk
    });
    var Qk = Gk(9852),
      hk = Gk(9752),
      ck = Gk(13507),
      xk = Gk(6147);
    const Hk = new Set,
      Jk = new Set;
    let dk = null;

    function Zk(kk) {
      Hk.has(kk) || (Hk.add(kk), Jk.add(kk), dk ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${Jk.size} names`, [...Jk]), Jk.clear(), dk = null
      }), 1e3))
    }

    function jk(kk, mk) {
      try {
        return (0, ck.getDefaultTexture)(kk, mk).url
      } catch {
        return Zk(kk), null
      }
    }

    function Mk(kk) {
      var mk, Gk;
      const ck = hk.f[kk];
      if (!ck || ck.itemTexture || !ck.textureInfo) return null;
      const {
        textureInfo: Hk,
        texturePerSide: Jk
      } = ck, dk = kk => {
        return "string" === typeof(mk = Jk && Array.isArray(Hk) ? Hk[Jk[kk]] : Hk) ? jk(mk, xk.h.BLOCK) : mk && "object" === typeof mk && "animTextures" in mk ? jk((0, Qk.i)(mk), xk.h.BLOCK) : null;
        var mk
      }, Zk = dk(2);
      return Zk ? {
        top: Zk,
        left: null !== (mk = dk(4)) && void 0 !== mk ? mk : Zk,
        right: null !== (Gk = dk(0)) && void 0 !== Gk ? Gk : Zk
      } : null
    }

    function nk(kk) {
      return jk(kk.replace(/\.png$/, ""), xk.h.BLOCK)
    }

    function ek(kk) {
      var mk;
      const Gk = hk.f[kk];
      return jk(null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.itemTexture) && void 0 !== mk ? mk : "string" === typeof(null === Gk || void 0 === Gk ? void 0 : Gk.textureInfo) ? Gk.textureInfo : kk, xk.h.ITEM)
    }

    function Xk(kk) {
      var mk, Gk;
      return hk.f[kk] ? null !== (mk = null === (Gk = Mk(kk)) || void 0 === Gk ? void 0 : Gk.top) && void 0 !== mk ? mk : ek(kk) : null
    }

    function Uk(kk) {
      return jk(kk, xk.h.ICON)
    }

    function gk(kk) {
      try {
        return Object(function() {
          var kk = new Error("Cannot find module 'undefined'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        }())
      } catch {
        return Zk(kk), null
      }
    }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
for (const kk in modules) Object.freeze(modules[kk]);