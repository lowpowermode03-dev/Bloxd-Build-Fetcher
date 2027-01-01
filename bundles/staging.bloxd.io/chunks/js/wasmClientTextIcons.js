export const id = 87;
export const ids = [87, 355];
export const modules = {
  45353: (CC, FC, zC) => {
    var IC = {
      "./Air Walk.png": 45358,
      "./Antlers Bonus.png": 45361,
      "./Arrow Damage Enchantment.png": 45364,
      "./Arrow Speed Enchantment.png": 45372,
      "./Attack Speed Enchantment.png": 45379,
      "./Blindness.png": 45381,
      "./Boating.png": 45385,
      "./Bounciness.png": 45393,
      "./Brain Rot.png": 45399,
      "./Break Speed Enchantment.png": 45404,
      "./Bunny Hop.png": 45406,
      "./Critical Damage Enchantment.png": 45410,
      "./Cross.png": 45412,
      "./Damage Enchantment.png": 45416,
      "./Damage Reduction.png": 45420,
      "./Damage.png": 45428,
      "./Digging Aura Enchantment.png": 45430,
      "./Dotted Friendship.png": 45439,
      "./Double Jump.png": 45444,
      "./Double Poop.png": 45447,
      "./Draugr Knight Head.png": 45454,
      "./Draugr Warper Head.png": 45462,
      "./Empty Hunger.png": 45466,
      "./FallDamage.png": 45469,
      "./Farming Aura Enchantment.png": 45476,
      "./Farming Yield Enchantment.png": 45478,
      "./Feather Falling.png": 45485,
      "./Feed Aura.png": 45488,
      "./Firecracker Boost Enchantment.png": 45491,
      "./Firecracker Cooldown Enchantment.png": 45500,
      "./Fist.png": 45504,
      "./Friends.png": 45508,
      "./Friendship.png": 45512,
      "./Frozen.png": 45518,
      "./Gliding Speed Enchantment.png": 45520,
      "./Gliding.png": 45522,
      "./Glowing.png": 45528,
      "./Haste.png": 45535,
      "./Healing Pulse.png": 45541,
      "./Health Enchantment.png": 45544,
      "./Health Regen Enchantment.png": 45549,
      "./Health Regen.png": 45553,
      "./Health.png": 45559,
      "./HealthShield.png": 45564,
      "./Heat Resistance.png": 45573,
      "./Horizontal Knockback Enchantment.png": 45582,
      "./Hunger.png": 45584,
      "./Hydrated.png": 45591,
      "./Invisible.png": 45594,
      "./Irradiated.png": 45597,
      "./Jump Boost.png": 45605,
      "./Knockback Resist Enchantment.png": 45609,
      "./Lifesteal.png": 45618,
      "./Lumber Aura Enchantment.png": 45620,
      "./Magma Golem Head.png": 45626,
      "./Max Health.png": 45635,
      "./Mining Aura Enchantment.png": 45637,
      "./Mining Yield Enchantment.png": 45644,
      "./Mining Yield.png": 45650,
      "./Mob Slayer.png": 45657,
      "./Mob Yield.png": 45660,
      "./Momentum Enchantment.png": 45662,
      "./Mystery Fish.png": 45666,
      "./Night Vision.png": 45668,
      "./Obsidian Boating.png": 45677,
      "./Pack Leader.png": 45681,
      "./Pickpocketer.png": 45690,
      "./Pixelated Heart.png": 45698,
      "./Poison Claws.png": 45705,
      "./Poisoned.png": 45711,
      "./Poopy.png": 45720,
      "./Protection Enchantment.png": 45722,
      "./Question Mark.png": 45729,
      "./Quick Charge Enchantment.png": 45734,
      "./Rainbow Wool.png": 45738,
      "./Rested Aura.png": 45744,
      "./Rested Damage.png": 45746,
      "./Rested Farming Yield.png": 45754,
      "./Rested Haste.png": 45756,
      "./Rested Speed.png": 45761,
      "./Riding Speed.png": 45765,
      "./Riding.png": 45770,
      "./Self Yield.png": 45778,
      "./Slowness.png": 45785,
      "./Speed.png": 45790,
      "./Stomp Damage Enchantment.png": 45797,
      "./Thief.png": 45801,
      "./Thorns.png": 45810,
      "./Trader Black.png": 45813,
      "./Trader Blue.png": 45819,
      "./Trader Piggy.png": 45821,
      "./Vertical Knockback Enchantment.png": 45829,
      "./VoidJump.png": 45837,
      "./Wall Climbing.png": 45840,
      "./Weakness.png": 45842,
      "./X-Ray Vision.png": 45851
    };

    function wC(CC) {
      var FC = cC(CC);
      return zC(FC)
    }

    function cC(CC) {
      if (!zC.o(IC, CC)) {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }
      return IC[CC]
    }
    wC.keys = function() {
      return Object.keys(IC)
    }, wC.resolve = cC, CC.exports = wC, wC.id = 45353
  },
  45866: (CC, FC, zC) => {
    var IC = {
      "./arrow.png": 45870,
      "./bubble.png": 45878,
      "./critical_hit.png": 45883,
      "./drift.png": 45888,
      "./effect_5.png": 45894,
      "./fishingFishSilhouette.png": 45896,
      "./generic_2.png": 45898,
      "./glint.png": 45900,
      "./heart.png": 45904,
      "./pixel_puff_6.png": 45906,
      "./scary_face.png": 45913,
      "./snowflake.png": 45922,
      "./soul_0.png": 45929,
      "./square_particle.png": 45931,
      "./z-particle.png": 45940
    };

    function wC(CC) {
      var FC = cC(CC);
      return zC(FC)
    }

    function cC(CC) {
      if (!zC.o(IC, CC)) {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }
      return IC[CC]
    }
    wC.keys = function() {
      return Object.keys(IC)
    }, wC.resolve = cC, CC.exports = wC, wC.id = 45866
  },
  45141: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      iconPackKib: () => nC,
      loadIconPack: () => kC,
      packedBlockTexture: () => vC,
      packedItemSprite: () => pC
    });
    let IC = null,
      wC = null,
      cC = null;
    const gC = new Map,
      yC = new Set;

    function kC() {
      const CC = "static/media/iconpack.edc28d1e9c454a49.bin";
      return cC ??= (async () => {
        const FC = await fetch(`${zC.p}${CC}`, {
          priority: "low"
        });
        if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
        const cC = await FC.blob(),
          gC = new DataView(await cC.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          yC = JSON.parse(await cC.slice(4, 4 + gC).text());
        let kC = 4 + gC;
        const GC = CC => {
            const FC = new Map;
            for (const [zC, IC] of CC) FC.set(zC, {
              start: kC,
              end: kC + IC
            }), kC += IC;
            return FC
          },
          vC = GC(yC.blocks),
          pC = GC(yC.items);
        if (kC !== cC.size) throw new Error(`its header lists ${kC} bytes of its ${cC.size}`);
        return IC = cC, wC = {
          blocks: vC,
          items: pC
        }, !0
      })().catch((CC => (cC = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", CC), !1))), cC
    }

    function GC(CC, FC, zC) {
      if (null === zC) return null;
      const cC = `${CC}/${FC}`;
      if (null === IC || null === wC) return yC.add(cC), zC;
      const kC = gC.get(cC);
      if (void 0 !== kC) return kC;
      const GC = wC[CC].get(FC);
      if (void 0 === GC || yC.has(cC)) return zC;
      const vC = URL.createObjectURL(IC.slice(GC.start, GC.end, "image/png"));
      return gC.set(cC, vC), vC
    }

    function vC(CC, FC) {
      return GC("blocks", CC, FC)
    }

    function pC(CC, FC) {
      return GC("items", CC, FC)
    }

    function nC() {
      return null === IC ? 0 : Math.round(IC.size / 1024)
    }
  },
  45344: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      answerFromItemSpriteSheet: () => iC,
      blockTextureUrl: () => UC,
      followBundledTextures: () => yC,
      ingameIconUrl: () => JC,
      itemSpriteUrl: () => tC,
      notFoundUrl: () => fC,
      particleUrl: () => SC
    });
    var IC = zC(42468),
      wC = zC(2757),
      cC = zC(3230),
      gC = zC(6978);

    function yC() {
      (0, cC.o)((() => {
        (0, wC.e)()
      }))
    }

    function kC(CC, FC) {
      const zC = (0, cC.n)();
      if (null === zC) return null;
      try {
        return zC.getDefaultTexture(CC, FC).url
      } catch {
        return null
      }
    }

    function GC(CC) {
      return kC(CC, gC.f.ITEM)
    }

    function vC(CC) {
      return kC(CC, gC.f.BLOCK)
    }
    var pC = zC(45141);

    function nC(CC, FC) {
      return `${zC.p}${CC}${encodeURIComponent(FC)}.png`
    }
    let MC = null;
    const NC = new Set;

    function iC(CC) {
      MC = CC
    }

    function tC(CC) {
      var FC;
      const zC = "static/items/ad9353f60fca701e/";
      if (!(0, IC.c)(CC)) return null;
      if (!NC.has(CC)) {
        var wC, cC;
        const FC = null !== (wC = null === (cC = MC) || void 0 === cC ? void 0 : cC.url(CC)) && void 0 !== wC ? wC : null;
        if (null !== FC) return FC;
        NC.add(CC)
      }
      return null !== (FC = GC(CC)) && void 0 !== FC ? FC : (0, pC.packedItemSprite)(CC, nC(zC, CC))
    }

    function JC(CC) {
      try {
        return zC(45353)(`./${CC}.png`)
      } catch {
        return null
      }
    }

    function fC() {
      return zC(45858)
    }

    function UC(CC) {
      var FC;
      const zC = "static/blocks/859d5f5875d82f47/";
      return CC.includes("[") ? null : null !== (FC = vC(CC)) && void 0 !== FC ? FC : (0, pC.packedBlockTexture)(CC, nC(zC, CC))
    }

    function SC(CC) {
      try {
        return zC(45866)(`./${CC}.png`)
      } catch {
        return null
      }
    }
  },
  45358: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45361: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45364: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45372: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45379: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45381: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45385: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45393: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45399: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45404: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45406: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45410: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45412: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45416: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45420: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45428: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45430: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45439: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45444: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45447: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45454: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45462: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45466: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45469: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45476: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45478: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45485: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45488: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45491: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45500: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45504: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45508: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45512: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45518: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45520: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45522: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45528: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45535: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45541: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45544: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45549: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45553: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45559: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45564: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45573: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45582: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45584: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45591: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45594: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45597: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45605: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45609: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45618: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45620: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45626: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45635: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45637: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45644: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45650: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45657: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45660: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45662: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45666: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45668: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45677: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45681: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45690: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45698: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45705: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45711: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45720: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45722: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45729: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45734: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45738: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45744: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45746: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45754: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45756: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45761: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45765: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45770: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45778: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45785: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45790: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45797: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45801: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45810: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45813: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45819: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45821: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45829: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45837: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45840: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45842: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45851: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45870: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45878: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45883: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45888: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45894: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45896: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45898: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45900: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45904: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45906: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45913: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45922: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45929: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45931: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45940: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45858: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);