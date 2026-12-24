export const id = 179;
export const ids = [179];
export const modules = {
  42965: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      getBlockFaces: () => Pi,
      getBlockTextureUrl: () => Di,
      getIngameIconUrl: () => Qi,
      getItemIconUrl: () => Xi,
      getItemTextureUrl: () => Zi,
      getParticleTextureUrl: () => zi
    });
    var ei = Ui(10086),
      Ri = Ui(9997),
      Wi = Ui(13824),
      mi = Ui(6466);
    const li = new Set,
      Gi = new Set;
    let Ii = null;

    function vi(ii) {
      li.has(ii) || (li.add(ii), Gi.add(ii), Ii ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${Gi.size} names`, [...Gi]), Gi.clear(), Ii = null
      }), 1e3))
    }

    function Si(ii, ui) {
      try {
        return (0, Wi.getDefaultTexture)(ii, ui).url
      } catch {
        return vi(ii), null
      }
    }

    function Pi(ii) {
      var ui, Ui;
      const Wi = Ri.l[ii];
      if (!Wi || Wi.itemTexture || !Wi.textureInfo) return null;
      const {
        textureInfo: li,
        texturePerSide: Gi
      } = Wi, Ii = ii => {
        return "string" === typeof(ui = Gi && Array.isArray(li) ? li[Gi[ii]] : li) ? Si(ui, mi.f.BLOCK) : ui && "object" === typeof ui && "animTextures" in ui ? Si((0, ei.e)(ui), mi.f.BLOCK) : null;
        var ui
      }, vi = Ii(2);
      return vi ? {
        top: vi,
        left: null !== (ui = Ii(4)) && void 0 !== ui ? ui : vi,
        right: null !== (Ui = Ii(0)) && void 0 !== Ui ? Ui : vi
      } : null
    }

    function Di(ii) {
      return Si(ii.replace(/\.png$/, ""), mi.f.BLOCK)
    }

    function Zi(ii) {
      var ui;
      const Ui = Ri.l[ii];
      return Si(null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.itemTexture) && void 0 !== ui ? ui : "string" === typeof(null === Ui || void 0 === Ui ? void 0 : Ui.textureInfo) ? Ui.textureInfo : ii, mi.f.ITEM)
    }

    function Xi(ii) {
      var ui, Ui;
      return Ri.l[ii] ? null !== (ui = null === (Ui = Pi(ii)) || void 0 === Ui ? void 0 : Ui.top) && void 0 !== ui ? ui : Zi(ii) : null
    }

    function Qi(ii) {
      return Si(ii, mi.f.ICON)
    }

    function zi(ii) {
      try {
        return Object(function() {
          var ii = new Error("Cannot find module 'undefined'");
          throw ii.code = "MODULE_NOT_FOUND", ii
        }())
      } catch {
        return vi(ii), null
      }
    }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
for (const ii in modules) Object.freeze(modules[ii]);