export const id = 179;
export const ids = [179];
export const modules = {
  43497: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      getBlockFaces: () => bw,
      getBlockTextureUrl: () => mw,
      getIngameIconUrl: () => tw,
      getItemIconUrl: () => Yw,
      getItemTextureUrl: () => Dw,
      getParticleTextureUrl: () => Mw
    });
    var sw = xw(10473),
      Kw = xw(10386),
      ow = xw(14170),
      vw = xw(6709);
    const Ow = new Set,
      Ww = new Set;
    let Sw = null;

    function Cw(ww) {
      Ow.has(ww) || (Ow.add(ww), Ww.add(ww), Sw ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${Ww.size} names`, [...Ww]), Ww.clear(), Sw = null
      }), 1e3))
    }

    function Hw(ww, dw) {
      try {
        return (0, ow.getDefaultTexture)(ww, dw).url
      } catch {
        return Cw(ww), null
      }
    }

    function bw(ww) {
      var dw, xw;
      const ow = Kw.g[ww];
      if (!ow || ow.itemTexture || !ow.textureInfo) return null;
      const {
        textureInfo: Ow,
        texturePerSide: Ww
      } = ow, Sw = ww => {
        return "string" === typeof(dw = Ww && Array.isArray(Ow) ? Ow[Ww[ww]] : Ow) ? Hw(dw, vw.g.BLOCK) : dw && "object" === typeof dw && "animTextures" in dw ? Hw((0, sw.j)(dw), vw.g.BLOCK) : null;
        var dw
      }, Cw = Sw(2);
      return Cw ? {
        top: Cw,
        left: null !== (dw = Sw(4)) && void 0 !== dw ? dw : Cw,
        right: null !== (xw = Sw(0)) && void 0 !== xw ? xw : Cw
      } : null
    }

    function mw(ww) {
      return Hw(ww.replace(/\.png$/, ""), vw.g.BLOCK)
    }

    function Dw(ww) {
      var dw;
      const xw = Kw.g[ww];
      return Hw(null !== (dw = null === xw || void 0 === xw ? void 0 : xw.itemTexture) && void 0 !== dw ? dw : "string" === typeof(null === xw || void 0 === xw ? void 0 : xw.textureInfo) ? xw.textureInfo : ww, vw.g.ITEM)
    }

    function Yw(ww) {
      var dw, xw;
      return Kw.g[ww] ? null !== (dw = null === (xw = bw(ww)) || void 0 === xw ? void 0 : xw.top) && void 0 !== dw ? dw : Dw(ww) : null
    }

    function tw(ww) {
      return Hw(ww, vw.g.ICON)
    }

    function Mw(ww) {
      try {
        return Object(function() {
          var ww = new Error("Cannot find module 'undefined'");
          throw ww.code = "MODULE_NOT_FOUND", ww
        }())
      } catch {
        return Cw(ww), null
      }
    }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
for (const ww in modules) Object.freeze(modules[ww]);