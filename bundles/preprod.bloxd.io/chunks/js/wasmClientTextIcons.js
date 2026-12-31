export const id = 87;
export const ids = [87, 355];
export const modules = {
  45611: (UU, pU, aU) => {
    var EU = {
      "./Air Walk.png": 45615,
      "./Antlers Bonus.png": 45623,
      "./Arrow Damage Enchantment.png": 45628,
      "./Arrow Speed Enchantment.png": 45632,
      "./Attack Speed Enchantment.png": 45639,
      "./Blindness.png": 45648,
      "./Boating.png": 45653,
      "./Bounciness.png": 45661,
      "./Brain Rot.png": 45669,
      "./Break Speed Enchantment.png": 45674,
      "./Bunny Hop.png": 45682,
      "./Critical Damage Enchantment.png": 45690,
      "./Cross.png": 45697,
      "./Damage Enchantment.png": 45704,
      "./Damage Reduction.png": 45713,
      "./Damage.png": 45716,
      "./Digging Aura Enchantment.png": 45721,
      "./Dotted Friendship.png": 45730,
      "./Double Jump.png": 45736,
      "./Double Poop.png": 45738,
      "./Draugr Knight Head.png": 45745,
      "./Draugr Warper Head.png": 45754,
      "./Empty Hunger.png": 45762,
      "./FallDamage.png": 45767,
      "./Farming Aura Enchantment.png": 45775,
      "./Farming Yield Enchantment.png": 45783,
      "./Feather Falling.png": 45789,
      "./Feed Aura.png": 45797,
      "./Firecracker Boost Enchantment.png": 45802,
      "./Firecracker Cooldown Enchantment.png": 45807,
      "./Fist.png": 45809,
      "./Friends.png": 45812,
      "./Friendship.png": 45820,
      "./Frozen.png": 45828,
      "./Gliding Speed Enchantment.png": 45834,
      "./Gliding.png": 45843,
      "./Glowing.png": 45852,
      "./Haste.png": 45860,
      "./Healing Pulse.png": 45862,
      "./Health Enchantment.png": 45871,
      "./Health Regen Enchantment.png": 45874,
      "./Health Regen.png": 45878,
      "./Health.png": 45887,
      "./HealthShield.png": 45892,
      "./Heat Resistance.png": 45897,
      "./Horizontal Knockback Enchantment.png": 45901,
      "./Hunger.png": 45906,
      "./Hydrated.png": 45915,
      "./Invisible.png": 45921,
      "./Irradiated.png": 45927,
      "./Jump Boost.png": 45933,
      "./Knockback Resist Enchantment.png": 45936,
      "./Lifesteal.png": 45939,
      "./Lumber Aura Enchantment.png": 45943,
      "./Magma Golem Head.png": 45950,
      "./Max Health.png": 45956,
      "./Mining Aura Enchantment.png": 45965,
      "./Mining Yield Enchantment.png": 45974,
      "./Mining Yield.png": 45977,
      "./Mob Slayer.png": 45982,
      "./Mob Yield.png": 45985,
      "./Momentum Enchantment.png": 45993,
      "./Mystery Fish.png": 46001,
      "./Night Vision.png": 46003,
      "./Obsidian Boating.png": 46007,
      "./Pack Leader.png": 46013,
      "./Pickpocketer.png": 46018,
      "./Pixelated Heart.png": 46022,
      "./Poison Claws.png": 46024,
      "./Poisoned.png": 46030,
      "./Poopy.png": 46039,
      "./Protection Enchantment.png": 46048,
      "./Question Mark.png": 46055,
      "./Quick Charge Enchantment.png": 46061,
      "./Rainbow Wool.png": 46069,
      "./Rested Aura.png": 46076,
      "./Rested Damage.png": 46078,
      "./Rested Farming Yield.png": 46086,
      "./Rested Haste.png": 46093,
      "./Rested Speed.png": 46101,
      "./Riding Speed.png": 46103,
      "./Riding.png": 46105,
      "./Self Yield.png": 46112,
      "./Slowness.png": 46118,
      "./Speed.png": 46124,
      "./Stomp Damage Enchantment.png": 46132,
      "./Thief.png": 46139,
      "./Thorns.png": 46146,
      "./Trader Black.png": 46152,
      "./Trader Blue.png": 46155,
      "./Trader Piggy.png": 46157,
      "./Vertical Knockback Enchantment.png": 46161,
      "./VoidJump.png": 46163,
      "./Wall Climbing.png": 46170,
      "./Weakness.png": 46179,
      "./X-Ray Vision.png": 46186
    };

    function cU(UU) {
      var pU = XU(UU);
      return aU(pU)
    }

    function XU(UU) {
      if (!aU.o(EU, UU)) {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }
      return EU[UU]
    }
    cU.keys = function() {
      return Object.keys(EU)
    }, cU.resolve = XU, UU.exports = cU, cU.id = 45611
  },
  46198: (UU, pU, aU) => {
    var EU = {
      "./arrow.png": 46207,
      "./bubble.png": 46213,
      "./critical_hit.png": 46221,
      "./drift.png": 46228,
      "./effect_5.png": 46233,
      "./fishingFishSilhouette.png": 46237,
      "./generic_2.png": 46243,
      "./glint.png": 46249,
      "./heart.png": 46257,
      "./pixel_puff_6.png": 46264,
      "./scary_face.png": 46270,
      "./snowflake.png": 46279,
      "./soul_0.png": 46282,
      "./square_particle.png": 46285,
      "./z-particle.png": 46288
    };

    function cU(UU) {
      var pU = XU(UU);
      return aU(pU)
    }

    function XU(UU) {
      if (!aU.o(EU, UU)) {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }
      return EU[UU]
    }
    cU.keys = function() {
      return Object.keys(EU)
    }, cU.resolve = XU, UU.exports = cU, cU.id = 46198
  },
  45379: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      iconPackKib: () => AU,
      loadIconPack: () => sU,
      packedBlockTexture: () => DU,
      packedItemSprite: () => vU
    });
    let EU = null,
      cU = null,
      XU = null;
    const dU = new Map,
      HU = new Set;

    function sU() {
      const UU = "static/media/iconpack.edc28d1e9c454a49.bin";
      return XU ??= (async () => {
        const pU = await fetch(`${aU.p}${UU}`, {
          priority: "low"
        });
        if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
        const XU = await pU.blob(),
          dU = new DataView(await XU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          HU = JSON.parse(await XU.slice(4, 4 + dU).text());
        let sU = 4 + dU;
        const hU = UU => {
            const pU = new Map;
            for (const [aU, EU] of UU) pU.set(aU, {
              start: sU,
              end: sU + EU
            }), sU += EU;
            return pU
          },
          DU = hU(HU.blocks),
          vU = hU(HU.items);
        if (sU !== XU.size) throw new Error(`its header lists ${sU} bytes of its ${XU.size}`);
        return EU = XU, cU = {
          blocks: DU,
          items: vU
        }, !0
      })().catch((UU => (XU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), XU
    }

    function hU(UU, pU, aU) {
      if (null === aU) return null;
      const XU = `${UU}/${pU}`;
      if (null === EU || null === cU) return HU.add(XU), aU;
      const sU = dU.get(XU);
      if (void 0 !== sU) return sU;
      const hU = cU[UU].get(pU);
      if (void 0 === hU || HU.has(XU)) return aU;
      const DU = URL.createObjectURL(EU.slice(hU.start, hU.end, "image/png"));
      return dU.set(XU, DU), DU
    }

    function DU(UU, pU) {
      return hU("blocks", UU, pU)
    }

    function vU(UU, pU) {
      return hU("items", UU, pU)
    }

    function AU() {
      return null === EU ? 0 : Math.round(EU.size / 1024)
    }
  },
  45602: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      answerFromItemSpriteSheet: () => KU,
      blockTextureUrl: () => rU,
      followBundledTextures: () => HU,
      ingameIconUrl: () => bU,
      itemSpriteUrl: () => VU,
      notFoundUrl: () => CU,
      particleUrl: () => TU
    });
    var EU = aU(42707),
      cU = aU(2770),
      XU = aU(3241),
      dU = aU(6963);

    function HU() {
      (0, XU.v)((() => {
        (0, cU.c)()
      }))
    }

    function sU(UU, pU) {
      const aU = (0, XU.r)();
      if (null === aU) return null;
      try {
        return aU.getDefaultTexture(UU, pU).url
      } catch {
        return null
      }
    }

    function hU(UU) {
      return sU(UU, dU.f.ITEM)
    }

    function DU(UU) {
      return sU(UU, dU.f.BLOCK)
    }
    var vU = aU(45379);

    function AU(UU, pU) {
      return `${aU.p}${UU}${encodeURIComponent(pU)}.png`
    }
    let nU = null;
    const MU = new Set;

    function KU(UU) {
      nU = UU
    }

    function VU(UU) {
      var pU;
      const aU = "static/items/ad9353f60fca701e/";
      if (!(0, EU.d)(UU)) return null;
      if (!MU.has(UU)) {
        var cU, XU;
        const pU = null !== (cU = null === (XU = nU) || void 0 === XU ? void 0 : XU.url(UU)) && void 0 !== cU ? cU : null;
        if (null !== pU) return pU;
        MU.add(UU)
      }
      return null !== (pU = hU(UU)) && void 0 !== pU ? pU : (0, vU.packedItemSprite)(UU, AU(aU, UU))
    }

    function bU(UU) {
      try {
        return aU(45611)(`./${UU}.png`)
      } catch {
        return null
      }
    }

    function CU() {
      return aU(46194)
    }

    function rU(UU) {
      var pU;
      const aU = "static/blocks/859d5f5875d82f47/";
      return UU.includes("[") ? null : null !== (pU = DU(UU)) && void 0 !== pU ? pU : (0, vU.packedBlockTexture)(UU, AU(aU, UU))
    }

    function TU(UU) {
      try {
        return aU(46198)(`./${UU}.png`)
      } catch {
        return null
      }
    }
  },
  45615: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45623: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45628: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45632: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45639: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45648: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45653: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45661: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45669: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45674: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45682: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45690: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45697: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45704: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45713: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45716: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45721: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45730: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45736: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45738: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45745: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45754: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45762: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45767: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45775: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45783: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45789: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45797: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45802: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45807: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45809: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45812: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45820: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45828: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45834: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45843: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45852: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45860: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45862: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45871: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45874: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45878: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45887: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45892: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45897: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45901: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45906: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45915: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45921: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45927: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45933: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45936: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45939: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45943: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45950: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45956: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45965: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45974: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45977: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45982: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45985: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45993: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46001: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46003: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46007: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46013: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46018: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46022: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46024: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46030: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46039: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46048: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46055: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46061: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46069: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46076: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46078: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46086: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46093: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46101: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46103: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46105: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46112: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46118: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46124: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46132: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46139: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46146: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46152: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46155: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46157: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46161: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46163: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46170: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46179: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46186: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46207: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46213: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46221: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46228: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46233: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46237: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46243: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46249: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46257: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46264: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46270: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46279: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46282: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46285: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46288: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46194: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);