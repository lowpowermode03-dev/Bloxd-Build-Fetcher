export const id = 87;
export const ids = [87, 353];
export const modules = {
  45430: (DD, ED, aD) => {
    var cD = {
      "./Air Walk.png": 45435,
      "./Antlers Bonus.png": 45439,
      "./Arrow Damage Enchantment.png": 45445,
      "./Arrow Speed Enchantment.png": 45450,
      "./Attack Speed Enchantment.png": 45456,
      "./Blindness.png": 45465,
      "./Boating.png": 45467,
      "./Bounciness.png": 45472,
      "./Brain Rot.png": 45480,
      "./Break Speed Enchantment.png": 45484,
      "./Bunny Hop.png": 45493,
      "./Critical Damage Enchantment.png": 45497,
      "./Cross.png": 45502,
      "./Damage Enchantment.png": 45509,
      "./Damage Reduction.png": 45512,
      "./Damage.png": 45515,
      "./Digging Aura Enchantment.png": 45519,
      "./Dotted Friendship.png": 45521,
      "./Double Jump.png": 45524,
      "./Double Poop.png": 45532,
      "./Draugr Knight Head.png": 45536,
      "./Draugr Warper Head.png": 45538,
      "./Empty Hunger.png": 45543,
      "./FallDamage.png": 45549,
      "./Farming Aura Enchantment.png": 45554,
      "./Farming Yield Enchantment.png": 45562,
      "./Feather Falling.png": 45565,
      "./Feed Aura.png": 45569,
      "./Firecracker Boost Enchantment.png": 45573,
      "./Firecracker Cooldown Enchantment.png": 45575,
      "./Fist.png": 45583,
      "./Friends.png": 45585,
      "./Friendship.png": 45594,
      "./Frozen.png": 45598,
      "./Gliding Speed Enchantment.png": 45606,
      "./Gliding.png": 45614,
      "./Glowing.png": 45619,
      "./Haste.png": 45623,
      "./Healing Pulse.png": 45630,
      "./Health Enchantment.png": 45634,
      "./Health Regen Enchantment.png": 45641,
      "./Health Regen.png": 45649,
      "./Health.png": 45658,
      "./HealthShield.png": 45665,
      "./Heat Resistance.png": 45674,
      "./Horizontal Knockback Enchantment.png": 45682,
      "./Hunger.png": 45687,
      "./Hydrated.png": 45696,
      "./Invisible.png": 45705,
      "./Irradiated.png": 45709,
      "./Jump Boost.png": 45711,
      "./Knockback Resist Enchantment.png": 45720,
      "./Lifesteal.png": 45728,
      "./Lumber Aura Enchantment.png": 45737,
      "./Magma Golem Head.png": 45740,
      "./Max Health.png": 45749,
      "./Mining Aura Enchantment.png": 45758,
      "./Mining Yield Enchantment.png": 45764,
      "./Mining Yield.png": 45772,
      "./Mob Slayer.png": 45777,
      "./Mob Yield.png": 45781,
      "./Momentum Enchantment.png": 45784,
      "./Mystery Fish.png": 45793,
      "./Night Vision.png": 45799,
      "./Obsidian Boating.png": 45803,
      "./Pack Leader.png": 45808,
      "./Pickpocketer.png": 45817,
      "./Pixelated Heart.png": 45819,
      "./Poison Claws.png": 45826,
      "./Poisoned.png": 45832,
      "./Poopy.png": 45838,
      "./Protection Enchantment.png": 45841,
      "./Question Mark.png": 45844,
      "./Quick Charge Enchantment.png": 45849,
      "./Rainbow Wool.png": 45851,
      "./Rested Aura.png": 45855,
      "./Rested Damage.png": 45864,
      "./Rested Farming Yield.png": 45870,
      "./Rested Haste.png": 45874,
      "./Rested Speed.png": 45880,
      "./Riding Speed.png": 45889,
      "./Riding.png": 45892,
      "./Self Yield.png": 45896,
      "./Slowness.png": 45899,
      "./Speed.png": 45906,
      "./Stomp Damage Enchantment.png": 45915,
      "./Thief.png": 45919,
      "./Thorns.png": 45926,
      "./Trader Black.png": 45934,
      "./Trader Blue.png": 45940,
      "./Trader Piggy.png": 45949,
      "./Vertical Knockback Enchantment.png": 45956,
      "./VoidJump.png": 45965,
      "./Wall Climbing.png": 45969,
      "./Weakness.png": 45974,
      "./X-Ray Vision.png": 45979
    };

    function mD(DD) {
      var ED = kD(DD);
      return aD(ED)
    }

    function kD(DD) {
      if (!aD.o(cD, DD)) {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }
      return cD[DD]
    }
    mD.keys = function() {
      return Object.keys(cD)
    }, mD.resolve = kD, DD.exports = mD, mD.id = 45430
  },
  45990: (DD, ED, aD) => {
    var cD = {
      "./arrow.png": 45998,
      "./bubble.png": 46e3,
      "./critical_hit.png": 46003,
      "./drift.png": 46010,
      "./effect_5.png": 46016,
      "./fishingFishSilhouette.png": 46025,
      "./generic_2.png": 46029,
      "./glint.png": 46032,
      "./heart.png": 46037,
      "./pixel_puff_6.png": 46045,
      "./scary_face.png": 46051,
      "./snowflake.png": 46054,
      "./soul_0.png": 46063,
      "./square_particle.png": 46066,
      "./z-particle.png": 46069
    };

    function mD(DD) {
      var ED = kD(DD);
      return aD(ED)
    }

    function kD(DD) {
      if (!aD.o(cD, DD)) {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }
      return cD[DD]
    }
    mD.keys = function() {
      return Object.keys(cD)
    }, mD.resolve = kD, DD.exports = mD, mD.id = 45990
  },
  45219: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      iconPackKib: () => yD,
      loadIconPack: () => nD,
      packedBlockTexture: () => ID,
      packedItemSprite: () => uD
    });
    let cD = null,
      mD = null,
      kD = null;
    const TD = new Map,
      vD = new Set;

    function nD() {
      const DD = "static/media/iconpack.edc28d1e9c454a49.bin";
      return kD ??= (async () => {
        const ED = await fetch(`${aD.p}${DD}`, {
          priority: "low"
        });
        if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
        const kD = await ED.blob(),
          TD = new DataView(await kD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          vD = JSON.parse(await kD.slice(4, 4 + TD).text());
        let nD = 4 + TD;
        const sD = DD => {
            const ED = new Map;
            for (const [aD, cD] of DD) ED.set(aD, {
              start: nD,
              end: nD + cD
            }), nD += cD;
            return ED
          },
          ID = sD(vD.blocks),
          uD = sD(vD.items);
        if (nD !== kD.size) throw new Error(`its header lists ${nD} bytes of its ${kD.size}`);
        return cD = kD, mD = {
          blocks: ID,
          items: uD
        }, !0
      })().catch((DD => (kD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), kD
    }

    function sD(DD, ED, aD) {
      if (null === aD) return null;
      const kD = `${DD}/${ED}`;
      if (null === cD || null === mD) return vD.add(kD), aD;
      const nD = TD.get(kD);
      if (void 0 !== nD) return nD;
      const sD = mD[DD].get(ED);
      if (void 0 === sD || vD.has(kD)) return aD;
      const ID = URL.createObjectURL(cD.slice(sD.start, sD.end, "image/png"));
      return TD.set(kD, ID), ID
    }

    function ID(DD, ED) {
      return sD("blocks", DD, ED)
    }

    function uD(DD, ED) {
      return sD("items", DD, ED)
    }

    function yD() {
      return null === cD ? 0 : Math.round(cD.size / 1024)
    }
  },
  45422: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      answerFromItemSpriteSheet: () => SD,
      blockTextureUrl: () => VD,
      followBundledTextures: () => vD,
      ingameIconUrl: () => FD,
      itemSpriteUrl: () => CD,
      notFoundUrl: () => jD,
      particleUrl: () => eD
    });
    var cD = aD(42492),
      mD = aD(2779),
      kD = aD(3186),
      TD = aD(6834);

    function vD() {
      (0, kD.n)((() => {
        (0, mD.e)()
      }))
    }

    function nD(DD, ED) {
      const aD = (0, kD.m)();
      if (null === aD) return null;
      try {
        return aD.getDefaultTexture(DD, ED).url
      } catch {
        return null
      }
    }
    var sD = aD(45219);

    function ID(DD, ED) {
      return `${aD.p}${DD}${encodeURIComponent(ED)}.png`
    }
    let uD = null;
    const yD = new Set;

    function SD(DD) {
      uD = DD
    }

    function CD(DD) {
      var ED;
      const aD = "static/items/ad9353f60fca701e/";
      if (!(0, cD.b)(DD)) return null;
      if (!yD.has(DD)) {
        var mD, kD;
        const ED = null !== (mD = null === (kD = uD) || void 0 === kD ? void 0 : kD.url(DD)) && void 0 !== mD ? mD : null;
        if (null !== ED) return ED;
        yD.add(DD)
      }
      return null !== (ED = function(DD) {
        return nD(DD, TD.g.ITEM)
      }(DD)) && void 0 !== ED ? ED : (0, sD.packedItemSprite)(DD, ID(aD, DD))
    }

    function FD(DD) {
      try {
        return aD(45430)(`./${DD}.png`)
      } catch {
        return null
      }
    }

    function jD() {
      return aD(45984)
    }

    function VD(DD) {
      var ED;
      const aD = "static/blocks/859d5f5875d82f47/";
      return DD.includes("[") ? null : null !== (ED = function(DD) {
        return nD(DD, TD.g.BLOCK)
      }(DD)) && void 0 !== ED ? ED : (0, sD.packedBlockTexture)(DD, ID(aD, DD))
    }

    function eD(DD) {
      try {
        return aD(45990)(`./${DD}.png`)
      } catch {
        return null
      }
    }
  },
  45435: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45439: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45445: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45450: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45456: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45465: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45467: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45472: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45480: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45484: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45493: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45497: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45502: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45509: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45512: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45515: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45519: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45521: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45524: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45532: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45536: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45538: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45543: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45549: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45554: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45562: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45565: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45569: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45573: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45575: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45583: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45585: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45594: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45598: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45606: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45614: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45619: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45623: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45630: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45634: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45641: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45649: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45658: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45665: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45674: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45682: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45687: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45696: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45705: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45709: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45711: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45720: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45728: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45737: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45740: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45749: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45758: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45764: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45772: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45777: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45781: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45784: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45793: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45799: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45803: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45808: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45817: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45819: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45826: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45832: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45838: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45841: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45844: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45849: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45851: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45855: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45864: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45870: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45874: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45880: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45889: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45892: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45896: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45899: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45906: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45915: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45919: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45926: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45934: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45940: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45949: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45956: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45965: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45969: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45974: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45979: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45998: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46e3: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46003: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46010: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46016: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46025: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46029: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46032: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46037: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46045: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46051: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46054: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46063: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46066: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46069: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45984: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);