export const id = 85;
export const ids = [85, 348];
export const modules = {
  44315: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      iconPackKib: () => TI,
      loadIconPack: () => fI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => yI
    });
    let AI = null,
      XI = null,
      aI = null;
    const KI = new Map,
      SI = new Set;

    function fI() {
      const II = "static/media/iconpack.9b4697e6c1340f86.bin";
      return aI ??= (async () => {
        const LI = await fetch(`${eI.p}${II}`, {
          priority: "low"
        });
        if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
        const aI = await LI.blob(),
          KI = new DataView(await aI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          SI = JSON.parse(await aI.slice(4, 4 + KI).text());
        let fI = 4 + KI;
        const GI = II => {
            const LI = new Map;
            for (const [eI, AI] of II) LI.set(eI, {
              start: fI,
              end: fI + AI
            }), fI += AI;
            return LI
          },
          uI = GI(SI.blocks),
          yI = GI(SI.items);
        if (fI !== aI.size) throw new Error(`its header lists ${fI} bytes of its ${aI.size}`);
        return AI = aI, XI = {
          blocks: uI,
          items: yI
        }, !0
      })().catch((II => (aI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), aI
    }

    function GI(II, LI, eI) {
      if (null === eI) return null;
      const aI = `${II}/${LI}`;
      if (null === AI || null === XI) return SI.add(aI), eI;
      const fI = KI.get(aI);
      if (void 0 !== fI) return fI;
      const GI = XI[II].get(LI);
      if (void 0 === GI || SI.has(aI)) return eI;
      const uI = URL.createObjectURL(AI.slice(GI.start, GI.end, "image/png"));
      return KI.set(aI, uI), uI
    }

    function uI(II, LI) {
      return GI("blocks", II, LI)
    }

    function yI(II, LI) {
      return GI("items", II, LI)
    }

    function TI() {
      return null === AI ? 0 : Math.round(AI.size / 1024)
    }
  },
  44516: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      blockTextureUrl: () => vI,
      followBundledTextures: () => SI,
      ingameIconUrl: () => TI,
      itemSpriteUrl: () => yI,
      notFoundUrl: () => HI,
      particleUrl: () => cI
    });
    var AI = eI(41634),
      XI = eI(2544),
      aI = eI(2958),
      KI = eI(5998);

    function SI() {
      (0, aI.q)((() => {
        (0, XI.c)()
      }))
    }

    function fI(II, LI) {
      const eI = (0, aI.n)();
      if (null === eI) return null;
      try {
        return eI.getDefaultTexture(II, LI).url
      } catch {
        return null
      }
    }
    var GI = eI(44315);

    function uI(II, LI) {
      return `${eI.p}${II}${encodeURIComponent(LI)}.png`
    }

    function yI(II) {
      var LI;
      const eI = "static/items/ad9353f60fca701e/";
      return (0, AI.d)(II) ? null !== (LI = function(II) {
        return fI(II, KI.i.ITEM)
      }(II)) && void 0 !== LI ? LI : (0, GI.packedItemSprite)(II, uI(eI, II)) : null
    }

    function TI(II) {
      try {
        return eI(44523)(`./${II}.png`)
      } catch {
        return null
      }
    }

    function HI() {
      return eI(45066)
    }

    function vI(II) {
      var LI;
      const eI = "static/blocks/ebe42cb89e3e31a2/";
      return II.includes("[") ? null : null !== (LI = function(II) {
        return fI(II, KI.i.BLOCK)
      }(II)) && void 0 !== LI ? LI : (0, GI.packedBlockTexture)(II, uI(eI, II))
    }

    function cI(II) {
      try {
        return eI(45071)(`./${II}.png`)
      } catch {
        return null
      }
    }
  },
  44523: (II, LI, eI) => {
    var AI = {
      "./Air Walk.png": 44530,
      "./Antlers Bonus.png": 44534,
      "./Arrow Damage Enchantment.png": 44540,
      "./Arrow Speed Enchantment.png": 44546,
      "./Attack Speed Enchantment.png": 44552,
      "./Blindness.png": 44560,
      "./Boating.png": 44562,
      "./Bounciness.png": 44564,
      "./Brain Rot.png": 44571,
      "./Break Speed Enchantment.png": 44578,
      "./Bunny Hop.png": 44580,
      "./Critical Damage Enchantment.png": 44588,
      "./Cross.png": 44592,
      "./Damage Enchantment.png": 44596,
      "./Damage Reduction.png": 44598,
      "./Damage.png": 44600,
      "./Digging Aura Enchantment.png": 44609,
      "./Dotted Friendship.png": 44612,
      "./Double Jump.png": 44615,
      "./Double Poop.png": 44623,
      "./Draugr Knight Head.png": 44625,
      "./Draugr Warper Head.png": 44631,
      "./Empty Hunger.png": 44640,
      "./FallDamage.png": 44644,
      "./Farming Aura Enchantment.png": 44646,
      "./Farming Yield Enchantment.png": 44651,
      "./Feather Falling.png": 44658,
      "./Feed Aura.png": 44665,
      "./Firecracker Boost Enchantment.png": 44674,
      "./Firecracker Cooldown Enchantment.png": 44682,
      "./Fist.png": 44686,
      "./Friends.png": 44688,
      "./Friendship.png": 44697,
      "./Frozen.png": 44703,
      "./Gliding Speed Enchantment.png": 44708,
      "./Gliding.png": 44711,
      "./Glowing.png": 44713,
      "./Haste.png": 44715,
      "./Healing Pulse.png": 44723,
      "./Health Enchantment.png": 44728,
      "./Health Regen Enchantment.png": 44737,
      "./Health Regen.png": 44745,
      "./Health.png": 44750,
      "./HealthShield.png": 44757,
      "./Heat Resistance.png": 44760,
      "./Horizontal Knockback Enchantment.png": 44765,
      "./Hunger.png": 44774,
      "./Hydrated.png": 44776,
      "./Invisible.png": 44785,
      "./Irradiated.png": 44793,
      "./Jump Boost.png": 44799,
      "./Knockback Resist Enchantment.png": 44804,
      "./Lifesteal.png": 44811,
      "./Lumber Aura Enchantment.png": 44813,
      "./Magma Golem Head.png": 44815,
      "./Max Health.png": 44822,
      "./Mining Aura Enchantment.png": 44829,
      "./Mining Yield Enchantment.png": 44835,
      "./Mining Yield.png": 44843,
      "./Mob Slayer.png": 44847,
      "./Mob Yield.png": 44851,
      "./Momentum Enchantment.png": 44857,
      "./Mystery Fish.png": 44866,
      "./Night Vision.png": 44873,
      "./Obsidian Boating.png": 44877,
      "./Pack Leader.png": 44886,
      "./Pickpocketer.png": 44893,
      "./Pixelated Heart.png": 44898,
      "./Poison Claws.png": 44906,
      "./Poisoned.png": 44909,
      "./Poopy.png": 44911,
      "./Protection Enchantment.png": 44915,
      "./Question Mark.png": 44918,
      "./Quick Charge Enchantment.png": 44921,
      "./Rainbow Wool.png": 44925,
      "./Rested Aura.png": 44929,
      "./Rested Damage.png": 44935,
      "./Rested Farming Yield.png": 44939,
      "./Rested Haste.png": 44945,
      "./Rested Speed.png": 44951,
      "./Riding Speed.png": 44959,
      "./Riding.png": 44966,
      "./Self Yield.png": 44974,
      "./Slowness.png": 44981,
      "./Speed.png": 44987,
      "./Stomp Damage Enchantment.png": 44996,
      "./Thief.png": 45004,
      "./Thorns.png": 45011,
      "./Trader Black.png": 45018,
      "./Trader Blue.png": 45025,
      "./Trader Piggy.png": 45028,
      "./Vertical Knockback Enchantment.png": 45035,
      "./VoidJump.png": 45043,
      "./Wall Climbing.png": 45052,
      "./Weakness.png": 45054,
      "./X-Ray Vision.png": 45061
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 44523
  },
  45071: (II, LI, eI) => {
    var AI = {
      "./arrow.png": 45074,
      "./bubble.png": 45081,
      "./critical_hit.png": 45088,
      "./drift.png": 45090,
      "./effect_5.png": 45092,
      "./fishingFishSilhouette.png": 45097,
      "./generic_2.png": 45106,
      "./glint.png": 45110,
      "./heart.png": 45116,
      "./pixel_puff_6.png": 45119,
      "./scary_face.png": 45125,
      "./snowflake.png": 45129,
      "./soul_0.png": 45132,
      "./square_particle.png": 45137,
      "./z-particle.png": 45143
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 45071
  },
  44530: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44534: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44540: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44546: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44552: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44560: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44562: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44564: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44571: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44578: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44580: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44588: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44592: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44596: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44598: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44600: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44609: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44612: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44615: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44623: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44625: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44631: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44640: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44644: (II, LI, eI) => {
    II.exports = eI.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44646: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44651: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44658: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44665: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44674: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44682: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44686: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44688: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44703: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44708: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44711: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44713: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44715: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44723: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44728: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44737: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44745: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44750: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44757: (II, LI, eI) => {
    II.exports = eI.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44765: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44776: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44785: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44793: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44799: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44804: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44811: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44813: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44815: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44822: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44829: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44835: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44843: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44847: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44851: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44857: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44866: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44873: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44877: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44886: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44893: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44898: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44906: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44909: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44911: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44915: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44921: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44925: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44935: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44939: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44945: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44951: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44959: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44966: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44974: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44981: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44987: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44996: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45004: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45011: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45018: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45028: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45035: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45043: (II, LI, eI) => {
    II.exports = eI.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45052: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45054: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45061: (II, LI, eI) => {
    II.exports = eI.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45074: (II, LI, eI) => {
    II.exports = eI.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45081: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45088: (II, LI, eI) => {
    II.exports = eI.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45090: (II, LI, eI) => {
    II.exports = eI.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45092: (II, LI, eI) => {
    II.exports = eI.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45097: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45106: (II, LI, eI) => {
    II.exports = eI.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45110: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45116: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45119: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45125: (II, LI, eI) => {
    II.exports = eI.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45129: (II, LI, eI) => {
    II.exports = eI.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45132: (II, LI, eI) => {
    II.exports = eI.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45137: (II, LI, eI) => {
    II.exports = eI.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45143: (II, LI, eI) => {
    II.exports = eI.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45066: (II, LI, eI) => {
    II.exports = eI.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);