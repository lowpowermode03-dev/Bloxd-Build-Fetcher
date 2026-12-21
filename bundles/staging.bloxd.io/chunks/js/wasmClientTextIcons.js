export const id = 85;
export const ids = [85, 343];
export const modules = {
  44136: (EE, mE, XE) => {
    var uE = {
      "./Air Walk.png": 44144,
      "./Antlers Bonus.png": 44151,
      "./Arrow Damage Enchantment.png": 44155,
      "./Arrow Speed Enchantment.png": 44159,
      "./Attack Speed Enchantment.png": 44162,
      "./Blindness.png": 44169,
      "./Boating.png": 44178,
      "./Bounciness.png": 44187,
      "./Brain Rot.png": 44189,
      "./Break Speed Enchantment.png": 44192,
      "./Bunny Hop.png": 44194,
      "./Critical Damage Enchantment.png": 44203,
      "./Cross.png": 44205,
      "./Damage Enchantment.png": 44207,
      "./Damage Reduction.png": 44210,
      "./Damage.png": 44213,
      "./Digging Aura Enchantment.png": 44218,
      "./Dotted Friendship.png": 44224,
      "./Double Jump.png": 44228,
      "./Double Poop.png": 44232,
      "./Draugr Knight Head.png": 44237,
      "./Draugr Warper Head.png": 44243,
      "./Empty Hunger.png": 44251,
      "./FallDamage.png": 44257,
      "./Farming Aura Enchantment.png": 44261,
      "./Farming Yield Enchantment.png": 44266,
      "./Feather Falling.png": 44268,
      "./Feed Aura.png": 44277,
      "./Firecracker Boost Enchantment.png": 44281,
      "./Firecracker Cooldown Enchantment.png": 44283,
      "./Fist.png": 44289,
      "./Friends.png": 44298,
      "./Friendship.png": 44304,
      "./Frozen.png": 44306,
      "./Gliding Speed Enchantment.png": 44315,
      "./Gliding.png": 44319,
      "./Glowing.png": 44322,
      "./Haste.png": 44325,
      "./Healing Pulse.png": 44328,
      "./Health Enchantment.png": 44333,
      "./Health Regen Enchantment.png": 44341,
      "./Health Regen.png": 44347,
      "./Health.png": 44354,
      "./HealthShield.png": 44359,
      "./Heat Resistance.png": 44366,
      "./Horizontal Knockback Enchantment.png": 44369,
      "./Hunger.png": 44375,
      "./Hydrated.png": 44381,
      "./Invisible.png": 44385,
      "./Irradiated.png": 44391,
      "./Jump Boost.png": 44400,
      "./Knockback Resist Enchantment.png": 44407,
      "./Lifesteal.png": 44411,
      "./Lumber Aura Enchantment.png": 44418,
      "./Magma Golem Head.png": 44422,
      "./Max Health.png": 44425,
      "./Mining Aura Enchantment.png": 44430,
      "./Mining Yield Enchantment.png": 44434,
      "./Mining Yield.png": 44440,
      "./Mob Slayer.png": 44449,
      "./Mob Yield.png": 44456,
      "./Momentum Enchantment.png": 44462,
      "./Mystery Fish.png": 44465,
      "./Night Vision.png": 44474,
      "./Obsidian Boating.png": 44482,
      "./Pack Leader.png": 44491,
      "./Pickpocketer.png": 44498,
      "./Pixelated Heart.png": 44507,
      "./Poison Claws.png": 44515,
      "./Poisoned.png": 44517,
      "./Poopy.png": 44525,
      "./Protection Enchantment.png": 44527,
      "./Question Mark.png": 44534,
      "./Quick Charge Enchantment.png": 44540,
      "./Rainbow Wool.png": 44542,
      "./Rested Aura.png": 44551,
      "./Rested Damage.png": 44557,
      "./Rested Farming Yield.png": 44564,
      "./Rested Haste.png": 44568,
      "./Rested Speed.png": 44574,
      "./Riding Speed.png": 44576,
      "./Riding.png": 44579,
      "./Self Yield.png": 44585,
      "./Slowness.png": 44587,
      "./Speed.png": 44590,
      "./Stomp Damage Enchantment.png": 44594,
      "./Thief.png": 44602,
      "./Thorns.png": 44608,
      "./Trader Black.png": 44611,
      "./Trader Blue.png": 44614,
      "./Trader Piggy.png": 44622,
      "./Vertical Knockback Enchantment.png": 44625,
      "./VoidJump.png": 44631,
      "./Wall Climbing.png": 44634,
      "./Weakness.png": 44642,
      "./X-Ray Vision.png": 44646
    };

    function OE(EE) {
      var mE = pE(EE);
      return XE(mE)
    }

    function pE(EE) {
      if (!XE.o(uE, EE)) {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }
      return uE[EE]
    }
    OE.keys = function() {
      return Object.keys(uE)
    }, OE.resolve = pE, EE.exports = OE, OE.id = 44136
  },
  44659: (EE, mE, XE) => {
    var uE = {
      "./arrow.png": 44667,
      "./bubble.png": 44670,
      "./critical_hit.png": 44673,
      "./drift.png": 44676,
      "./effect_5.png": 44679,
      "./fishingFishSilhouette.png": 44686,
      "./generic_2.png": 44691,
      "./glint.png": 44698,
      "./heart.png": 44707,
      "./pixel_puff_6.png": 44712,
      "./scary_face.png": 44716,
      "./snowflake.png": 44721,
      "./soul_0.png": 44728,
      "./square_particle.png": 44737,
      "./z-particle.png": 44742
    };

    function OE(EE) {
      var mE = pE(EE);
      return XE(mE)
    }

    function pE(EE) {
      if (!XE.o(uE, EE)) {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }
      return uE[EE]
    }
    OE.keys = function() {
      return Object.keys(uE)
    }, OE.resolve = pE, EE.exports = OE, OE.id = 44659
  },
  43925: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      iconPackKib: () => cE,
      loadIconPack: () => DE,
      packedBlockTexture: () => CE,
      packedItemSprite: () => IE
    });
    let uE = null,
      OE = null,
      pE = null;
    const lE = new Map,
      UE = new Set;

    function DE() {
      const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return pE ??= (async () => {
        const mE = await fetch(`${XE.p}${EE}`, {
          priority: "low"
        });
        if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
        const pE = await mE.blob(),
          lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          UE = JSON.parse(await pE.slice(4, 4 + lE).text());
        let DE = 4 + lE;
        const qE = EE => {
            const mE = new Map;
            for (const [XE, uE] of EE) mE.set(XE, {
              start: DE,
              end: DE + uE
            }), DE += uE;
            return mE
          },
          CE = qE(UE.blocks),
          IE = qE(UE.items);
        if (DE !== pE.size) throw new Error(`its header lists ${DE} bytes of its ${pE.size}`);
        return uE = pE, OE = {
          blocks: CE,
          items: IE
        }, !0
      })().catch((EE => (pE = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", EE), !1))), pE
    }

    function qE(EE, mE, XE) {
      if (null === XE) return null;
      const pE = `${EE}/${mE}`;
      if (null === uE || null === OE) return UE.add(pE), XE;
      const DE = lE.get(pE);
      if (void 0 !== DE) return DE;
      const qE = OE[EE].get(mE);
      if (void 0 === qE || UE.has(pE)) return XE;
      const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
      return lE.set(pE, CE), CE
    }

    function CE(EE, mE) {
      return qE("blocks", EE, mE)
    }

    function IE(EE, mE) {
      return qE("items", EE, mE)
    }

    function cE() {
      return null === uE ? 0 : Math.round(uE.size / 1024)
    }
  },
  44127: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      blockTextureUrl: () => ME,
      followBundledTextures: () => UE,
      ingameIconUrl: () => cE,
      itemSpriteUrl: () => IE,
      notFoundUrl: () => LE,
      particleUrl: () => eE
    });
    var uE = XE(41255),
      OE = XE(2642),
      pE = XE(2996),
      lE = XE(6202);

    function UE() {
      (0, pE.k)((() => {
        (0, OE.d)()
      }))
    }

    function DE(EE, mE) {
      const XE = (0, pE.j)();
      if (null === XE) return null;
      try {
        return XE.getDefaultTexture(EE, mE).url
      } catch {
        return null
      }
    }
    var qE = XE(43925);

    function CE(EE, mE) {
      return `${XE.p}${EE}${encodeURIComponent(mE)}.png`
    }

    function IE(EE) {
      var mE;
      const XE = "static/items/3087cc57f016910f/";
      return (0, uE.e)(EE) ? null !== (mE = function(EE) {
        return DE(EE, lE.g.ITEM)
      }(EE)) && void 0 !== mE ? mE : (0, qE.packedItemSprite)(EE, CE(XE, EE)) : null
    }

    function cE(EE) {
      try {
        return XE(44136)(`./${EE}.png`)
      } catch {
        return null
      }
    }

    function LE() {
      return XE(44654)
    }

    function ME(EE) {
      var mE;
      const XE = "static/blocks/ebe42cb89e3e31a2/";
      return EE.includes("[") ? null : null !== (mE = function(EE) {
        return DE(EE, lE.g.BLOCK)
      }(EE)) && void 0 !== mE ? mE : (0, qE.packedBlockTexture)(EE, CE(XE, EE))
    }

    function eE(EE) {
      try {
        return XE(44659)(`./${EE}.png`)
      } catch {
        return null
      }
    }
  },
  44144: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44151: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44155: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44159: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44162: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44169: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44178: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44187: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44189: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44192: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44194: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44203: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44205: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44207: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44210: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44213: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44218: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44224: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44228: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44232: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44237: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44243: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44251: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44257: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44261: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44266: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44268: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44277: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44281: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44283: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44289: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44298: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44304: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44306: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44315: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44319: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44322: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44325: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44328: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44333: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44341: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44347: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44354: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44359: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44366: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44369: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44375: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44381: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44385: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44391: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44400: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44407: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44411: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44418: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44422: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44425: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44430: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44434: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44440: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44449: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44456: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44462: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44465: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44474: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44482: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44491: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44498: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44507: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44515: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44517: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44525: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44527: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44534: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44540: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44542: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44551: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44557: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44564: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44568: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44574: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44576: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44579: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44585: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44587: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44590: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44594: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44602: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44608: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44611: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44614: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44622: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44625: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44631: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44634: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44642: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44646: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44667: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44670: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44673: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44676: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44679: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44686: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44691: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44698: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44707: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44712: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  44716: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44721: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44728: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44737: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44742: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44654: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);