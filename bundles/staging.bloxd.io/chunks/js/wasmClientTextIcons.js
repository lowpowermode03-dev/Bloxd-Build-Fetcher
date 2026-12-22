export const id = 85;
export const ids = [85, 348];
export const modules = {
  44461: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      iconPackKib: () => AF,
      loadIconPack: () => uF,
      packedBlockTexture: () => NF,
      packedItemSprite: () => rF
    });
    let EF = null,
      VF = null,
      UF = null;
    const ZF = new Map,
      pF = new Set;

    function uF() {
      const FF = "static/media/iconpack.9b4697e6c1340f86.bin";
      return UF ??= (async () => {
        const LF = await fetch(`${yF.p}${FF}`, {
          priority: "low"
        });
        if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
        const UF = await LF.blob(),
          ZF = new DataView(await UF.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pF = JSON.parse(await UF.slice(4, 4 + ZF).text());
        let uF = 4 + ZF;
        const HF = FF => {
            const LF = new Map;
            for (const [yF, EF] of FF) LF.set(yF, {
              start: uF,
              end: uF + EF
            }), uF += EF;
            return LF
          },
          NF = HF(pF.blocks),
          rF = HF(pF.items);
        if (uF !== UF.size) throw new Error(`its header lists ${uF} bytes of its ${UF.size}`);
        return EF = UF, VF = {
          blocks: NF,
          items: rF
        }, !0
      })().catch((FF => (UF = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", FF), !1))), UF
    }

    function HF(FF, LF, yF) {
      if (null === yF) return null;
      const UF = `${FF}/${LF}`;
      if (null === EF || null === VF) return pF.add(UF), yF;
      const uF = ZF.get(UF);
      if (void 0 !== uF) return uF;
      const HF = VF[FF].get(LF);
      if (void 0 === HF || pF.has(UF)) return yF;
      const NF = URL.createObjectURL(EF.slice(HF.start, HF.end, "image/png"));
      return ZF.set(UF, NF), NF
    }

    function NF(FF, LF) {
      return HF("blocks", FF, LF)
    }

    function rF(FF, LF) {
      return HF("items", FF, LF)
    }

    function AF() {
      return null === EF ? 0 : Math.round(EF.size / 1024)
    }
  },
  44671: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      blockTextureUrl: () => JF,
      followBundledTextures: () => pF,
      ingameIconUrl: () => AF,
      itemSpriteUrl: () => rF,
      notFoundUrl: () => CF,
      particleUrl: () => GF
    });
    var EF = yF(41735),
      VF = yF(2651),
      UF = yF(3014),
      ZF = yF(6165);

    function pF() {
      (0, UF.p)((() => {
        (0, VF.c)()
      }))
    }

    function uF(FF, LF) {
      const yF = (0, UF.n)();
      if (null === yF) return null;
      try {
        return yF.getDefaultTexture(FF, LF).url
      } catch {
        return null
      }
    }
    var HF = yF(44461);

    function NF(FF, LF) {
      return `${yF.p}${FF}${encodeURIComponent(LF)}.png`
    }

    function rF(FF) {
      var LF;
      const yF = "static/items/ad9353f60fca701e/";
      return (0, EF.b)(FF) ? null !== (LF = function(FF) {
        return uF(FF, ZF.h.ITEM)
      }(FF)) && void 0 !== LF ? LF : (0, HF.packedItemSprite)(FF, NF(yF, FF)) : null
    }

    function AF(FF) {
      try {
        return yF(44678)(`./${FF}.png`)
      } catch {
        return null
      }
    }

    function CF() {
      return yF(45230)
    }

    function JF(FF) {
      var LF;
      const yF = "static/blocks/ebe42cb89e3e31a2/";
      return FF.includes("[") ? null : null !== (LF = function(FF) {
        return uF(FF, ZF.h.BLOCK)
      }(FF)) && void 0 !== LF ? LF : (0, HF.packedBlockTexture)(FF, NF(yF, FF))
    }

    function GF(FF) {
      try {
        return yF(45232)(`./${FF}.png`)
      } catch {
        return null
      }
    }
  },
  44678: (FF, LF, yF) => {
    var EF = {
      "./Air Walk.png": 44684,
      "./Antlers Bonus.png": 44687,
      "./Arrow Damage Enchantment.png": 44694,
      "./Arrow Speed Enchantment.png": 44700,
      "./Attack Speed Enchantment.png": 44706,
      "./Blindness.png": 44712,
      "./Boating.png": 44720,
      "./Bounciness.png": 44728,
      "./Brain Rot.png": 44730,
      "./Break Speed Enchantment.png": 44737,
      "./Bunny Hop.png": 44743,
      "./Critical Damage Enchantment.png": 44751,
      "./Cross.png": 44757,
      "./Damage Enchantment.png": 44764,
      "./Damage Reduction.png": 44773,
      "./Damage.png": 44775,
      "./Digging Aura Enchantment.png": 44779,
      "./Dotted Friendship.png": 44787,
      "./Double Jump.png": 44795,
      "./Double Poop.png": 44799,
      "./Draugr Knight Head.png": 44802,
      "./Draugr Warper Head.png": 44804,
      "./Empty Hunger.png": 44808,
      "./FallDamage.png": 44816,
      "./Farming Aura Enchantment.png": 44825,
      "./Farming Yield Enchantment.png": 44834,
      "./Feather Falling.png": 44843,
      "./Feed Aura.png": 44851,
      "./Firecracker Boost Enchantment.png": 44857,
      "./Firecracker Cooldown Enchantment.png": 44866,
      "./Fist.png": 44873,
      "./Friends.png": 44875,
      "./Friendship.png": 44882,
      "./Frozen.png": 44889,
      "./Gliding Speed Enchantment.png": 44898,
      "./Gliding.png": 44900,
      "./Glowing.png": 44903,
      "./Haste.png": 44912,
      "./Healing Pulse.png": 44917,
      "./Health Enchantment.png": 44922,
      "./Health Regen Enchantment.png": 44928,
      "./Health Regen.png": 44931,
      "./Health.png": 44933,
      "./HealthShield.png": 44939,
      "./Heat Resistance.png": 44944,
      "./Horizontal Knockback Enchantment.png": 44951,
      "./Hunger.png": 44960,
      "./Hydrated.png": 44968,
      "./Invisible.png": 44973,
      "./Irradiated.png": 44982,
      "./Jump Boost.png": 44990,
      "./Knockback Resist Enchantment.png": 44995,
      "./Lifesteal.png": 44998,
      "./Lumber Aura Enchantment.png": 45e3,
      "./Magma Golem Head.png": 45007,
      "./Max Health.png": 45012,
      "./Mining Aura Enchantment.png": 45017,
      "./Mining Yield Enchantment.png": 45019,
      "./Mining Yield.png": 45027,
      "./Mob Slayer.png": 45033,
      "./Mob Yield.png": 45039,
      "./Momentum Enchantment.png": 45044,
      "./Mystery Fish.png": 45052,
      "./Night Vision.png": 45058,
      "./Obsidian Boating.png": 45060,
      "./Pack Leader.png": 45063,
      "./Pickpocketer.png": 45071,
      "./Pixelated Heart.png": 45078,
      "./Poison Claws.png": 45081,
      "./Poisoned.png": 45088,
      "./Poopy.png": 45090,
      "./Protection Enchantment.png": 45097,
      "./Question Mark.png": 45099,
      "./Quick Charge Enchantment.png": 45102,
      "./Rainbow Wool.png": 45106,
      "./Rested Aura.png": 45115,
      "./Rested Damage.png": 45122,
      "./Rested Farming Yield.png": 45125,
      "./Rested Haste.png": 45128,
      "./Rested Speed.png": 45135,
      "./Riding Speed.png": 45140,
      "./Riding.png": 45143,
      "./Self Yield.png": 45152,
      "./Slowness.png": 45160,
      "./Speed.png": 45169,
      "./Stomp Damage Enchantment.png": 45171,
      "./Thief.png": 45180,
      "./Thorns.png": 45182,
      "./Trader Black.png": 45187,
      "./Trader Blue.png": 45196,
      "./Trader Piggy.png": 45198,
      "./Vertical Knockback Enchantment.png": 45207,
      "./VoidJump.png": 45213,
      "./Wall Climbing.png": 45216,
      "./Weakness.png": 45218,
      "./X-Ray Vision.png": 45223
    };

    function VF(FF) {
      var LF = UF(FF);
      return yF(LF)
    }

    function UF(FF) {
      if (!yF.o(EF, FF)) {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }
      return EF[FF]
    }
    VF.keys = function() {
      return Object.keys(EF)
    }, VF.resolve = UF, FF.exports = VF, VF.id = 44678
  },
  45232: (FF, LF, yF) => {
    var EF = {
      "./arrow.png": 45236,
      "./bubble.png": 45244,
      "./critical_hit.png": 45246,
      "./drift.png": 45255,
      "./effect_5.png": 45260,
      "./fishingFishSilhouette.png": 45267,
      "./generic_2.png": 45274,
      "./glint.png": 45283,
      "./heart.png": 45289,
      "./pixel_puff_6.png": 45296,
      "./scary_face.png": 45303,
      "./snowflake.png": 45306,
      "./soul_0.png": 45315,
      "./square_particle.png": 45319,
      "./z-particle.png": 45322
    };

    function VF(FF) {
      var LF = UF(FF);
      return yF(LF)
    }

    function UF(FF) {
      if (!yF.o(EF, FF)) {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }
      return EF[FF]
    }
    VF.keys = function() {
      return Object.keys(EF)
    }, VF.resolve = UF, FF.exports = VF, VF.id = 45232
  },
  44684: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44687: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44694: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44700: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44706: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44712: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44720: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44728: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44730: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44737: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44743: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44751: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44757: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44764: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44773: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44775: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44779: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44787: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44795: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44799: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44802: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44804: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44808: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44816: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44825: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44834: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44843: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44851: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44857: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44866: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44873: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44875: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44882: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44889: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44898: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44900: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44903: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44912: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44917: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44922: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44928: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44931: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44933: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44939: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44944: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44951: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44960: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44968: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44973: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44982: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44990: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44995: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44998: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45e3: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45007: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45012: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45017: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45019: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45027: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45033: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45039: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45044: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45052: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45058: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45060: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45063: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45071: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45078: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45081: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45088: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45090: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45097: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45099: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45102: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45106: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45115: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45122: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45125: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45128: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45135: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45140: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45143: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45152: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45160: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45169: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45171: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45180: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45182: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45187: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45196: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45198: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45207: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45213: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45216: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45218: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45223: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45236: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45244: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45246: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45255: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45260: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45267: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45274: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45283: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45289: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45296: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45303: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45306: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45315: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45319: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45322: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45230: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);