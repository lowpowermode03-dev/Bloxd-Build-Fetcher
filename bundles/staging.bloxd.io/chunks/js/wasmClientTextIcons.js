export const id = 87;
export const ids = [87, 353];
export const modules = {
  45015: (mm, xm, Qm) => {
    var am = {
      "./Air Walk.png": 45023,
      "./Antlers Bonus.png": 45025,
      "./Arrow Damage Enchantment.png": 45029,
      "./Arrow Speed Enchantment.png": 45033,
      "./Attack Speed Enchantment.png": 45040,
      "./Blindness.png": 45043,
      "./Boating.png": 45050,
      "./Bounciness.png": 45052,
      "./Brain Rot.png": 45061,
      "./Break Speed Enchantment.png": 45068,
      "./Bunny Hop.png": 45071,
      "./Critical Damage Enchantment.png": 45080,
      "./Cross.png": 45085,
      "./Damage Enchantment.png": 45094,
      "./Damage Reduction.png": 45098,
      "./Damage.png": 45101,
      "./Digging Aura Enchantment.png": 45107,
      "./Dotted Friendship.png": 45112,
      "./Double Jump.png": 45121,
      "./Double Poop.png": 45127,
      "./Draugr Knight Head.png": 45130,
      "./Draugr Warper Head.png": 45136,
      "./Empty Hunger.png": 45142,
      "./FallDamage.png": 45144,
      "./Farming Aura Enchantment.png": 45148,
      "./Farming Yield Enchantment.png": 45156,
      "./Feather Falling.png": 45159,
      "./Feed Aura.png": 45162,
      "./Firecracker Boost Enchantment.png": 45167,
      "./Firecracker Cooldown Enchantment.png": 45175,
      "./Fist.png": 45184,
      "./Friends.png": 45187,
      "./Friendship.png": 45196,
      "./Frozen.png": 45200,
      "./Gliding Speed Enchantment.png": 45203,
      "./Gliding.png": 45208,
      "./Glowing.png": 45211,
      "./Haste.png": 45218,
      "./Healing Pulse.png": 45221,
      "./Health Enchantment.png": 45223,
      "./Health Regen Enchantment.png": 45226,
      "./Health Regen.png": 45233,
      "./Health.png": 45237,
      "./HealthShield.png": 45240,
      "./Heat Resistance.png": 45249,
      "./Horizontal Knockback Enchantment.png": 45252,
      "./Hunger.png": 45255,
      "./Hydrated.png": 45263,
      "./Invisible.png": 45270,
      "./Irradiated.png": 45274,
      "./Jump Boost.png": 45280,
      "./Knockback Resist Enchantment.png": 45284,
      "./Lifesteal.png": 45288,
      "./Lumber Aura Enchantment.png": 45295,
      "./Magma Golem Head.png": 45303,
      "./Max Health.png": 45310,
      "./Mining Aura Enchantment.png": 45317,
      "./Mining Yield Enchantment.png": 45319,
      "./Mining Yield.png": 45321,
      "./Mob Slayer.png": 45323,
      "./Mob Yield.png": 45326,
      "./Momentum Enchantment.png": 45328,
      "./Mystery Fish.png": 45337,
      "./Night Vision.png": 45342,
      "./Obsidian Boating.png": 45349,
      "./Pack Leader.png": 45353,
      "./Pickpocketer.png": 45357,
      "./Pixelated Heart.png": 45363,
      "./Poison Claws.png": 45367,
      "./Poisoned.png": 45376,
      "./Poopy.png": 45382,
      "./Protection Enchantment.png": 45388,
      "./Question Mark.png": 45397,
      "./Quick Charge Enchantment.png": 45402,
      "./Rainbow Wool.png": 45410,
      "./Rested Aura.png": 45419,
      "./Rested Damage.png": 45427,
      "./Rested Farming Yield.png": 45431,
      "./Rested Haste.png": 45435,
      "./Rested Speed.png": 45442,
      "./Riding Speed.png": 45449,
      "./Riding.png": 45453,
      "./Self Yield.png": 45462,
      "./Slowness.png": 45469,
      "./Speed.png": 45475,
      "./Stomp Damage Enchantment.png": 45480,
      "./Thief.png": 45487,
      "./Thorns.png": 45492,
      "./Trader Black.png": 45495,
      "./Trader Blue.png": 45498,
      "./Trader Piggy.png": 45501,
      "./Vertical Knockback Enchantment.png": 45504,
      "./VoidJump.png": 45509,
      "./Wall Climbing.png": 45515,
      "./Weakness.png": 45518,
      "./X-Ray Vision.png": 45522
    };

    function Xm(mm) {
      var xm = Om(mm);
      return Qm(xm)
    }

    function Om(mm) {
      if (!Qm.o(am, mm)) {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }
      return am[mm]
    }
    Xm.keys = function() {
      return Object.keys(am)
    }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 45015
  },
  45534: (mm, xm, Qm) => {
    var am = {
      "./arrow.png": 45542,
      "./bubble.png": 45545,
      "./critical_hit.png": 45551,
      "./drift.png": 45554,
      "./effect_5.png": 45556,
      "./fishingFishSilhouette.png": 45560,
      "./generic_2.png": 45565,
      "./glint.png": 45571,
      "./heart.png": 45578,
      "./pixel_puff_6.png": 45585,
      "./scary_face.png": 45590,
      "./snowflake.png": 45597,
      "./soul_0.png": 45601,
      "./square_particle.png": 45606,
      "./z-particle.png": 45614
    };

    function Xm(mm) {
      var xm = Om(mm);
      return Qm(xm)
    }

    function Om(mm) {
      if (!Qm.o(am, mm)) {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }
      return am[mm]
    }
    Xm.keys = function() {
      return Object.keys(am)
    }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 45534
  },
  44795: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      iconPackKib: () => em,
      loadIconPack: () => Ym,
      packedBlockTexture: () => Km,
      packedItemSprite: () => ym
    });
    let am = null,
      Xm = null,
      Om = null;
    const nm = new Map,
      gm = new Set;

    function Ym() {
      const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Om ??= (async () => {
        const xm = await fetch(`${Qm.p}${mm}`, {
          priority: "low"
        });
        if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
        const Om = await xm.blob(),
          nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gm = JSON.parse(await Om.slice(4, 4 + nm).text());
        let Ym = 4 + nm;
        const cm = mm => {
            const xm = new Map;
            for (const [Qm, am] of mm) xm.set(Qm, {
              start: Ym,
              end: Ym + am
            }), Ym += am;
            return xm
          },
          Km = cm(gm.blocks),
          ym = cm(gm.items);
        if (Ym !== Om.size) throw new Error(`its header lists ${Ym} bytes of its ${Om.size}`);
        return am = Om, Xm = {
          blocks: Km,
          items: ym
        }, !0
      })().catch((mm => (Om = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Om
    }

    function cm(mm, xm, Qm) {
      if (null === Qm) return null;
      const Om = `${mm}/${xm}`;
      if (null === am || null === Xm) return gm.add(Om), Qm;
      const Ym = nm.get(Om);
      if (void 0 !== Ym) return Ym;
      const cm = Xm[mm].get(xm);
      if (void 0 === cm || gm.has(Om)) return Qm;
      const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
      return nm.set(Om, Km), Km
    }

    function Km(mm, xm) {
      return cm("blocks", mm, xm)
    }

    function ym(mm, xm) {
      return cm("items", mm, xm)
    }

    function em() {
      return null === am ? 0 : Math.round(am.size / 1024)
    }
  },
  45011: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      answerFromItemSpriteSheet: () => Fm,
      blockTextureUrl: () => um,
      followBundledTextures: () => gm,
      ingameIconUrl: () => Vm,
      itemSpriteUrl: () => bm,
      notFoundUrl: () => Dm,
      particleUrl: () => Pm
    });
    var am = Qm(42122),
      Xm = Qm(2705),
      Om = Qm(3132),
      nm = Qm(6818);

    function gm() {
      (0, Om.r)((() => {
        (0, Xm.e)()
      }))
    }

    function Ym(mm, xm) {
      const Qm = (0, Om.o)();
      if (null === Qm) return null;
      try {
        return Qm.getDefaultTexture(mm, xm).url
      } catch {
        return null
      }
    }
    var cm = Qm(44795);

    function Km(mm, xm) {
      return `${Qm.p}${mm}${encodeURIComponent(xm)}.png`
    }
    let ym = null;
    const em = new Set;

    function Fm(mm) {
      ym = mm
    }

    function bm(mm) {
      var xm;
      const Qm = "static/items/ad9353f60fca701e/";
      if (!(0, am.b)(mm)) return null;
      if (!em.has(mm)) {
        var Xm, Om;
        const xm = null !== (Xm = null === (Om = ym) || void 0 === Om ? void 0 : Om.url(mm)) && void 0 !== Xm ? Xm : null;
        if (null !== xm) return xm;
        em.add(mm)
      }
      return null !== (xm = function(mm) {
        return Ym(mm, nm.g.ITEM)
      }(mm)) && void 0 !== xm ? xm : (0, cm.packedItemSprite)(mm, Km(Qm, mm))
    }

    function Vm(mm) {
      try {
        return Qm(45015)(`./${mm}.png`)
      } catch {
        return null
      }
    }

    function Dm() {
      return Qm(45527)
    }

    function um(mm) {
      var xm;
      const Qm = "static/blocks/859d5f5875d82f47/";
      return mm.includes("[") ? null : null !== (xm = function(mm) {
        return Ym(mm, nm.g.BLOCK)
      }(mm)) && void 0 !== xm ? xm : (0, cm.packedBlockTexture)(mm, Km(Qm, mm))
    }

    function Pm(mm) {
      try {
        return Qm(45534)(`./${mm}.png`)
      } catch {
        return null
      }
    }
  },
  45023: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45025: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45029: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45033: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45040: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45043: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45050: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45052: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45061: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45068: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45071: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45080: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45085: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45094: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45098: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45101: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45107: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45112: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45121: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45127: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45130: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45136: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45142: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45144: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45148: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45156: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45159: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45162: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45167: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45175: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45184: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45187: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45196: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45200: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45203: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45208: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45211: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45218: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45221: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45223: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45226: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45233: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45237: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45240: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45249: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45252: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45255: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45263: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45270: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45274: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45280: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45284: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45288: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45295: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45303: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45310: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45317: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45319: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45321: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45323: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45326: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45328: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45337: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45342: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45349: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45353: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45357: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45363: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45367: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45376: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45382: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45388: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45397: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45402: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45410: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45419: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45427: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45431: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45435: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45442: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45449: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45453: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45462: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45469: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45475: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45480: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45487: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45492: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45495: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45498: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45501: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45504: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45509: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45515: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45518: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45522: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45542: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45545: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45551: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45554: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45556: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45560: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45565: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45571: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45578: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45585: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45590: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45597: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45601: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45606: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45614: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45527: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);