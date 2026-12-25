export const id = 86;
export const ids = [86, 349];
export const modules = {
  44378: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      iconPackKib: () => nt,
      loadIconPack: () => Yt,
      packedBlockTexture: () => dt,
      packedItemSprite: () => xt
    });
    let kt = null,
      St = null,
      Nt = null;
    const gt = new Map,
      Lt = new Set;

    function Yt() {
      const tt = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Nt ??= (async () => {
        const rt = await fetch(`${Bt.p}${tt}`, {
          priority: "low"
        });
        if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
        const Nt = await rt.blob(),
          gt = new DataView(await Nt.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Lt = JSON.parse(await Nt.slice(4, 4 + gt).text());
        let Yt = 4 + gt;
        const Dt = tt => {
            const rt = new Map;
            for (const [Bt, kt] of tt) rt.set(Bt, {
              start: Yt,
              end: Yt + kt
            }), Yt += kt;
            return rt
          },
          dt = Dt(Lt.blocks),
          xt = Dt(Lt.items);
        if (Yt !== Nt.size) throw new Error(`its header lists ${Yt} bytes of its ${Nt.size}`);
        return kt = Nt, St = {
          blocks: dt,
          items: xt
        }, !0
      })().catch((tt => (Nt = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", tt), !1))), Nt
    }

    function Dt(tt, rt, Bt) {
      if (null === Bt) return null;
      const Nt = `${tt}/${rt}`;
      if (null === kt || null === St) return Lt.add(Nt), Bt;
      const Yt = gt.get(Nt);
      if (void 0 !== Yt) return Yt;
      const Dt = St[tt].get(rt);
      if (void 0 === Dt || Lt.has(Nt)) return Bt;
      const dt = URL.createObjectURL(kt.slice(Dt.start, Dt.end, "image/png"));
      return gt.set(Nt, dt), dt
    }

    function dt(tt, rt) {
      return Dt("blocks", tt, rt)
    }

    function xt(tt, rt) {
      return Dt("items", tt, rt)
    }

    function nt() {
      return null === kt ? 0 : Math.round(kt.size / 1024)
    }
  },
  44592: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      blockTextureUrl: () => Mt,
      followBundledTextures: () => Lt,
      ingameIconUrl: () => nt,
      itemSpriteUrl: () => xt,
      notFoundUrl: () => Ut,
      particleUrl: () => it
    });
    var kt = Bt(41799),
      St = Bt(2582),
      Nt = Bt(2998),
      gt = Bt(6317);

    function Lt() {
      (0, Nt.v)((() => {
        (0, St.c)()
      }))
    }

    function Yt(tt, rt) {
      const Bt = (0, Nt.r)();
      if (null === Bt) return null;
      try {
        return Bt.getDefaultTexture(tt, rt).url
      } catch {
        return null
      }
    }
    var Dt = Bt(44378);

    function dt(tt, rt) {
      return `${Bt.p}${tt}${encodeURIComponent(rt)}.png`
    }

    function xt(tt) {
      var rt;
      const Bt = "static/items/ad9353f60fca701e/";
      return (0, kt.c)(tt) ? null !== (rt = function(tt) {
        return Yt(tt, gt.f.ITEM)
      }(tt)) && void 0 !== rt ? rt : (0, Dt.packedItemSprite)(tt, dt(Bt, tt)) : null
    }

    function nt(tt) {
      try {
        return Bt(44601)(`./${tt}.png`)
      } catch {
        return null
      }
    }

    function Ut() {
      return Bt(45155)
    }

    function Mt(tt) {
      var rt;
      const Bt = "static/blocks/859d5f5875d82f47/";
      return tt.includes("[") ? null : null !== (rt = function(tt) {
        return Yt(tt, gt.f.BLOCK)
      }(tt)) && void 0 !== rt ? rt : (0, Dt.packedBlockTexture)(tt, dt(Bt, tt))
    }

    function it(tt) {
      try {
        return Bt(45157)(`./${tt}.png`)
      } catch {
        return null
      }
    }
  },
  44601: (tt, rt, Bt) => {
    var kt = {
      "./Air Walk.png": 44610,
      "./Antlers Bonus.png": 44619,
      "./Arrow Damage Enchantment.png": 44623,
      "./Arrow Speed Enchantment.png": 44629,
      "./Attack Speed Enchantment.png": 44634,
      "./Blindness.png": 44638,
      "./Boating.png": 44642,
      "./Bounciness.png": 44645,
      "./Brain Rot.png": 44648,
      "./Break Speed Enchantment.png": 44653,
      "./Bunny Hop.png": 44658,
      "./Critical Damage Enchantment.png": 44666,
      "./Cross.png": 44673,
      "./Damage Enchantment.png": 44679,
      "./Damage Reduction.png": 44682,
      "./Damage.png": 44686,
      "./Digging Aura Enchantment.png": 44692,
      "./Dotted Friendship.png": 44694,
      "./Double Jump.png": 44701,
      "./Double Poop.png": 44710,
      "./Draugr Knight Head.png": 44712,
      "./Draugr Warper Head.png": 44721,
      "./Empty Hunger.png": 44730,
      "./FallDamage.png": 44735,
      "./Farming Aura Enchantment.png": 44743,
      "./Farming Yield Enchantment.png": 44748,
      "./Feather Falling.png": 44753,
      "./Feed Aura.png": 44759,
      "./Firecracker Boost Enchantment.png": 44765,
      "./Firecracker Cooldown Enchantment.png": 44770,
      "./Fist.png": 44772,
      "./Friends.png": 44780,
      "./Friendship.png": 44784,
      "./Frozen.png": 44793,
      "./Gliding Speed Enchantment.png": 44798,
      "./Gliding.png": 44804,
      "./Glowing.png": 44811,
      "./Haste.png": 44819,
      "./Healing Pulse.png": 44825,
      "./Health Enchantment.png": 44829,
      "./Health Regen Enchantment.png": 44838,
      "./Health Regen.png": 44843,
      "./Health.png": 44852,
      "./HealthShield.png": 44857,
      "./Heat Resistance.png": 44863,
      "./Horizontal Knockback Enchantment.png": 44870,
      "./Hunger.png": 44876,
      "./Hydrated.png": 44883,
      "./Invisible.png": 44891,
      "./Irradiated.png": 44893,
      "./Jump Boost.png": 44896,
      "./Knockback Resist Enchantment.png": 44902,
      "./Lifesteal.png": 44911,
      "./Lumber Aura Enchantment.png": 44919,
      "./Magma Golem Head.png": 44928,
      "./Max Health.png": 44932,
      "./Mining Aura Enchantment.png": 44936,
      "./Mining Yield Enchantment.png": 44943,
      "./Mining Yield.png": 44951,
      "./Mob Slayer.png": 44954,
      "./Mob Yield.png": 44957,
      "./Momentum Enchantment.png": 44966,
      "./Mystery Fish.png": 44972,
      "./Night Vision.png": 44981,
      "./Obsidian Boating.png": 44985,
      "./Pack Leader.png": 44992,
      "./Pickpocketer.png": 44995,
      "./Pixelated Heart.png": 45001,
      "./Poison Claws.png": 45006,
      "./Poisoned.png": 45010,
      "./Poopy.png": 45013,
      "./Protection Enchantment.png": 45017,
      "./Question Mark.png": 45021,
      "./Quick Charge Enchantment.png": 45023,
      "./Rainbow Wool.png": 45032,
      "./Rested Aura.png": 45036,
      "./Rested Damage.png": 45042,
      "./Rested Farming Yield.png": 45050,
      "./Rested Haste.png": 45057,
      "./Rested Speed.png": 45061,
      "./Riding Speed.png": 45068,
      "./Riding.png": 45073,
      "./Self Yield.png": 45082,
      "./Slowness.png": 45087,
      "./Speed.png": 45096,
      "./Stomp Damage Enchantment.png": 45104,
      "./Thief.png": 45107,
      "./Thorns.png": 45111,
      "./Trader Black.png": 45120,
      "./Trader Blue.png": 45122,
      "./Trader Piggy.png": 45127,
      "./Vertical Knockback Enchantment.png": 45134,
      "./VoidJump.png": 45138,
      "./Wall Climbing.png": 45140,
      "./Weakness.png": 45143,
      "./X-Ray Vision.png": 45152
    };

    function St(tt) {
      var rt = Nt(tt);
      return Bt(rt)
    }

    function Nt(tt) {
      if (!Bt.o(kt, tt)) {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }
      return kt[tt]
    }
    St.keys = function() {
      return Object.keys(kt)
    }, St.resolve = Nt, tt.exports = St, St.id = 44601
  },
  45157: (tt, rt, Bt) => {
    var kt = {
      "./arrow.png": 45162,
      "./bubble.png": 45166,
      "./critical_hit.png": 45171,
      "./drift.png": 45174,
      "./effect_5.png": 45181,
      "./fishingFishSilhouette.png": 45189,
      "./generic_2.png": 45197,
      "./glint.png": 45199,
      "./heart.png": 45206,
      "./pixel_puff_6.png": 45213,
      "./scary_face.png": 45221,
      "./snowflake.png": 45224,
      "./soul_0.png": 45232,
      "./square_particle.png": 45237,
      "./z-particle.png": 45245
    };

    function St(tt) {
      var rt = Nt(tt);
      return Bt(rt)
    }

    function Nt(tt) {
      if (!Bt.o(kt, tt)) {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }
      return kt[tt]
    }
    St.keys = function() {
      return Object.keys(kt)
    }, St.resolve = Nt, tt.exports = St, St.id = 45157
  },
  44610: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44619: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44623: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44629: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44634: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44638: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44642: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44645: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44648: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44653: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44658: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44666: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44673: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44679: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44682: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44686: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44692: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44694: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44701: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44710: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44712: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44721: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44730: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44735: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44743: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44748: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44753: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44759: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44765: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44770: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44772: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44780: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44784: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44793: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44798: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44804: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44811: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44819: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44825: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44829: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44838: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44843: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44852: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44857: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44863: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44870: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44876: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44883: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44891: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44893: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44896: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44902: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44911: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44919: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44928: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44932: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44936: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44943: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44951: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44954: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44957: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44966: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44972: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44981: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44985: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44992: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44995: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45001: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45006: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45010: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45013: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45017: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45021: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45023: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45032: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45036: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45042: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45050: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45057: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45061: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45068: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45073: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45082: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45087: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45096: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45104: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45107: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45111: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45120: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45122: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45127: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45134: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45138: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45140: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45143: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45152: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45162: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45166: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45171: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45174: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45181: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45189: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45197: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45199: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45206: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45213: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45221: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45224: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45232: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45237: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45245: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45155: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);