export const id = 85;
export const ids = [85, 347];
export const modules = {
  44596: (VV, GV, FV) => {
    var kV = {
      "./Air Walk.png": 44598,
      "./Antlers Bonus.png": 44607,
      "./Arrow Damage Enchantment.png": 44609,
      "./Arrow Speed Enchantment.png": 44614,
      "./Attack Speed Enchantment.png": 44623,
      "./Blindness.png": 44632,
      "./Boating.png": 44641,
      "./Bounciness.png": 44646,
      "./Brain Rot.png": 44653,
      "./Break Speed Enchantment.png": 44662,
      "./Bunny Hop.png": 44669,
      "./Critical Damage Enchantment.png": 44675,
      "./Cross.png": 44679,
      "./Damage Enchantment.png": 44682,
      "./Damage Reduction.png": 44690,
      "./Damage.png": 44692,
      "./Digging Aura Enchantment.png": 44695,
      "./Dotted Friendship.png": 44701,
      "./Double Jump.png": 44704,
      "./Double Poop.png": 44709,
      "./Draugr Knight Head.png": 44718,
      "./Draugr Warper Head.png": 44722,
      "./Empty Hunger.png": 44730,
      "./FallDamage.png": 44737,
      "./Farming Aura Enchantment.png": 44741,
      "./Farming Yield Enchantment.png": 44748,
      "./Feather Falling.png": 44752,
      "./Feed Aura.png": 44755,
      "./Firecracker Boost Enchantment.png": 44764,
      "./Firecracker Cooldown Enchantment.png": 44770,
      "./Fist.png": 44777,
      "./Friends.png": 44786,
      "./Friendship.png": 44795,
      "./Frozen.png": 44798,
      "./Gliding Speed Enchantment.png": 44801,
      "./Gliding.png": 44803,
      "./Glowing.png": 44812,
      "./Haste.png": 44821,
      "./Healing Pulse.png": 44823,
      "./Health Enchantment.png": 44832,
      "./Health Regen Enchantment.png": 44839,
      "./Health Regen.png": 44843,
      "./Health.png": 44846,
      "./HealthShield.png": 44855,
      "./Heat Resistance.png": 44863,
      "./Horizontal Knockback Enchantment.png": 44865,
      "./Hunger.png": 44867,
      "./Hydrated.png": 44872,
      "./Invisible.png": 44875,
      "./Irradiated.png": 44879,
      "./Jump Boost.png": 44882,
      "./Knockback Resist Enchantment.png": 44888,
      "./Lifesteal.png": 44890,
      "./Lumber Aura Enchantment.png": 44899,
      "./Magma Golem Head.png": 44904,
      "./Max Health.png": 44909,
      "./Mining Aura Enchantment.png": 44914,
      "./Mining Yield Enchantment.png": 44920,
      "./Mining Yield.png": 44925,
      "./Mob Slayer.png": 44932,
      "./Mob Yield.png": 44941,
      "./Momentum Enchantment.png": 44949,
      "./Mystery Fish.png": 44956,
      "./Night Vision.png": 44958,
      "./Obsidian Boating.png": 44965,
      "./Pack Leader.png": 44968,
      "./Pickpocketer.png": 44977,
      "./Pixelated Heart.png": 44982,
      "./Poison Claws.png": 44985,
      "./Poisoned.png": 44990,
      "./Poopy.png": 44995,
      "./Protection Enchantment.png": 44997,
      "./Question Mark.png": 45001,
      "./Quick Charge Enchantment.png": 45008,
      "./Rainbow Wool.png": 45015,
      "./Rested Aura.png": 45023,
      "./Rested Damage.png": 45025,
      "./Rested Farming Yield.png": 45028,
      "./Rested Haste.png": 45031,
      "./Rested Speed.png": 45034,
      "./Riding Speed.png": 45037,
      "./Riding.png": 45039,
      "./Self Yield.png": 45043,
      "./Slowness.png": 45045,
      "./Speed.png": 45050,
      "./Stomp Damage Enchantment.png": 45059,
      "./Thief.png": 45068,
      "./Thorns.png": 45071,
      "./Trader Black.png": 45074,
      "./Trader Blue.png": 45081,
      "./Trader Piggy.png": 45089,
      "./Vertical Knockback Enchantment.png": 45097,
      "./VoidJump.png": 45101,
      "./Wall Climbing.png": 45103,
      "./Weakness.png": 45109,
      "./X-Ray Vision.png": 45116
    };

    function iV(VV) {
      var GV = lV(VV);
      return FV(GV)
    }

    function lV(VV) {
      if (!FV.o(kV, VV)) {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }
      return kV[VV]
    }
    iV.keys = function() {
      return Object.keys(kV)
    }, iV.resolve = lV, VV.exports = iV, iV.id = 44596
  },
  45126: (VV, GV, FV) => {
    var kV = {
      "./arrow.png": 45131,
      "./bubble.png": 45140,
      "./critical_hit.png": 45144,
      "./drift.png": 45146,
      "./effect_5.png": 45151,
      "./fishingFishSilhouette.png": 45153,
      "./generic_2.png": 45157,
      "./glint.png": 45160,
      "./heart.png": 45164,
      "./pixel_puff_6.png": 45169,
      "./scary_face.png": 45173,
      "./snowflake.png": 45178,
      "./soul_0.png": 45187,
      "./square_particle.png": 45191,
      "./z-particle.png": 45193
    };

    function iV(VV) {
      var GV = lV(VV);
      return FV(GV)
    }

    function lV(VV) {
      if (!FV.o(kV, VV)) {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }
      return kV[VV]
    }
    iV.keys = function() {
      return Object.keys(kV)
    }, iV.resolve = lV, VV.exports = iV, iV.id = 45126
  },
  44347: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      iconPackKib: () => MV,
      loadIconPack: () => yV,
      packedBlockTexture: () => dV,
      packedItemSprite: () => XV
    });
    let kV = null,
      iV = null,
      lV = null;
    const fV = new Map,
      KV = new Set;

    function yV() {
      const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
      return lV ??= (async () => {
        const GV = await fetch(`${FV.p}${VV}`, {
          priority: "low"
        });
        if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
        const lV = await GV.blob(),
          fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KV = JSON.parse(await lV.slice(4, 4 + fV).text());
        let yV = 4 + fV;
        const IV = VV => {
            const GV = new Map;
            for (const [FV, kV] of VV) GV.set(FV, {
              start: yV,
              end: yV + kV
            }), yV += kV;
            return GV
          },
          dV = IV(KV.blocks),
          XV = IV(KV.items);
        if (yV !== lV.size) throw new Error(`its header lists ${yV} bytes of its ${lV.size}`);
        return kV = lV, iV = {
          blocks: dV,
          items: XV
        }, !0
      })().catch((VV => (lV = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", VV), !1))), lV
    }

    function IV(VV, GV, FV) {
      if (null === FV) return null;
      const lV = `${VV}/${GV}`;
      if (null === kV || null === iV) return KV.add(lV), FV;
      const yV = fV.get(lV);
      if (void 0 !== yV) return yV;
      const IV = iV[VV].get(GV);
      if (void 0 === IV || KV.has(lV)) return FV;
      const dV = URL.createObjectURL(kV.slice(IV.start, IV.end, "image/png"));
      return fV.set(lV, dV), dV
    }

    function dV(VV, GV) {
      return IV("blocks", VV, GV)
    }

    function XV(VV, GV) {
      return IV("items", VV, GV)
    }

    function MV() {
      return null === kV ? 0 : Math.round(kV.size / 1024)
    }
  },
  44587: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      blockTextureUrl: () => jV,
      followBundledTextures: () => KV,
      ingameIconUrl: () => MV,
      itemSpriteUrl: () => XV,
      notFoundUrl: () => LV,
      particleUrl: () => RV
    });
    var kV = FV(41633),
      iV = FV(2657),
      lV = FV(3036),
      fV = FV(6167);

    function KV() {
      (0, lV.n)((() => {
        (0, iV.c)()
      }))
    }

    function yV(VV, GV) {
      const FV = (0, lV.m)();
      if (null === FV) return null;
      try {
        return FV.getDefaultTexture(VV, GV).url
      } catch {
        return null
      }
    }
    var IV = FV(44347);

    function dV(VV, GV) {
      return `${FV.p}${VV}${encodeURIComponent(GV)}.png`
    }

    function XV(VV) {
      var GV;
      const FV = "static/items/ad9353f60fca701e/";
      return (0, kV.e)(VV) ? null !== (GV = function(VV) {
        return yV(VV, fV.f.ITEM)
      }(VV)) && void 0 !== GV ? GV : (0, IV.packedItemSprite)(VV, dV(FV, VV)) : null
    }

    function MV(VV) {
      try {
        return FV(44596)(`./${VV}.png`)
      } catch {
        return null
      }
    }

    function LV() {
      return FV(45124)
    }

    function jV(VV) {
      var GV;
      const FV = "static/blocks/859d5f5875d82f47/";
      return VV.includes("[") ? null : null !== (GV = function(VV) {
        return yV(VV, fV.f.BLOCK)
      }(VV)) && void 0 !== GV ? GV : (0, IV.packedBlockTexture)(VV, dV(FV, VV))
    }

    function RV(VV) {
      try {
        return FV(45126)(`./${VV}.png`)
      } catch {
        return null
      }
    }
  },
  44598: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44607: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44609: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44614: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44623: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44632: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44641: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44646: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44653: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44662: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44669: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44675: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44679: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44682: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44690: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44692: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44695: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44701: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44704: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44709: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44718: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44722: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44730: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44737: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44741: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44748: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44752: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44755: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44764: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44770: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44777: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44786: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44795: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44798: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44801: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44803: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44812: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44821: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44823: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44832: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44839: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44843: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44846: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44855: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44863: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44865: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44867: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44872: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44875: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44879: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44882: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44888: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44890: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44899: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44904: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44909: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44914: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44920: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44925: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44932: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44941: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44949: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44956: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44958: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44965: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44968: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44977: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44982: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44985: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44990: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44995: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44997: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45001: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45008: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45015: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45023: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45025: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45028: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45031: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45034: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45037: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45039: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45043: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45045: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45050: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45059: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45068: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45071: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45074: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45081: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45089: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45097: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45101: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45103: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45109: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45116: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45131: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45140: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45144: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45146: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45151: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45153: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45157: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45160: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45164: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45169: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45173: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45178: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45187: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45191: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45193: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45124: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);