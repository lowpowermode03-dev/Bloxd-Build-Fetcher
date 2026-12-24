export const id = 86;
export const ids = [86, 349];
export const modules = {
  44568: (ii, ui, Ui) => {
    var ei = {
      "./Air Walk.png": 44576,
      "./Antlers Bonus.png": 44584,
      "./Arrow Damage Enchantment.png": 44591,
      "./Arrow Speed Enchantment.png": 44593,
      "./Attack Speed Enchantment.png": 44596,
      "./Blindness.png": 44603,
      "./Boating.png": 44605,
      "./Bounciness.png": 44607,
      "./Brain Rot.png": 44615,
      "./Break Speed Enchantment.png": 44618,
      "./Bunny Hop.png": 44627,
      "./Critical Damage Enchantment.png": 44632,
      "./Cross.png": 44640,
      "./Damage Enchantment.png": 44643,
      "./Damage Reduction.png": 44652,
      "./Damage.png": 44661,
      "./Digging Aura Enchantment.png": 44665,
      "./Dotted Friendship.png": 44673,
      "./Double Jump.png": 44677,
      "./Double Poop.png": 44679,
      "./Draugr Knight Head.png": 44682,
      "./Draugr Warper Head.png": 44690,
      "./Empty Hunger.png": 44699,
      "./FallDamage.png": 44704,
      "./Farming Aura Enchantment.png": 44709,
      "./Farming Yield Enchantment.png": 44718,
      "./Feather Falling.png": 44725,
      "./Feed Aura.png": 44731,
      "./Firecracker Boost Enchantment.png": 44735,
      "./Firecracker Cooldown Enchantment.png": 44743,
      "./Fist.png": 44750,
      "./Friends.png": 44754,
      "./Friendship.png": 44761,
      "./Frozen.png": 44769,
      "./Gliding Speed Enchantment.png": 44773,
      "./Gliding.png": 44775,
      "./Glowing.png": 44783,
      "./Haste.png": 44789,
      "./Healing Pulse.png": 44798,
      "./Health Enchantment.png": 44801,
      "./Health Regen Enchantment.png": 44803,
      "./Health Regen.png": 44806,
      "./Health.png": 44813,
      "./HealthShield.png": 44821,
      "./Heat Resistance.png": 44826,
      "./Horizontal Knockback Enchantment.png": 44829,
      "./Hunger.png": 44834,
      "./Hydrated.png": 44842,
      "./Invisible.png": 44847,
      "./Irradiated.png": 44852,
      "./Jump Boost.png": 44861,
      "./Knockback Resist Enchantment.png": 44870,
      "./Lifesteal.png": 44875,
      "./Lumber Aura Enchantment.png": 44883,
      "./Magma Golem Head.png": 44890,
      "./Max Health.png": 44897,
      "./Mining Aura Enchantment.png": 44906,
      "./Mining Yield Enchantment.png": 44914,
      "./Mining Yield.png": 44916,
      "./Mob Slayer.png": 44919,
      "./Mob Yield.png": 44927,
      "./Momentum Enchantment.png": 44930,
      "./Mystery Fish.png": 44937,
      "./Night Vision.png": 44943,
      "./Obsidian Boating.png": 44952,
      "./Pack Leader.png": 44961,
      "./Pickpocketer.png": 44965,
      "./Pixelated Heart.png": 44967,
      "./Poison Claws.png": 44976,
      "./Poisoned.png": 44980,
      "./Poopy.png": 44988,
      "./Protection Enchantment.png": 44992,
      "./Question Mark.png": 44996,
      "./Quick Charge Enchantment.png": 45e3,
      "./Rainbow Wool.png": 45004,
      "./Rested Aura.png": 45006,
      "./Rested Damage.png": 45012,
      "./Rested Farming Yield.png": 45015,
      "./Rested Haste.png": 45024,
      "./Rested Speed.png": 45033,
      "./Riding Speed.png": 45039,
      "./Riding.png": 45046,
      "./Self Yield.png": 45054,
      "./Slowness.png": 45057,
      "./Speed.png": 45064,
      "./Stomp Damage Enchantment.png": 45066,
      "./Thief.png": 45071,
      "./Thorns.png": 45079,
      "./Trader Black.png": 45087,
      "./Trader Blue.png": 45095,
      "./Trader Piggy.png": 45103,
      "./Vertical Knockback Enchantment.png": 45105,
      "./VoidJump.png": 45113,
      "./Wall Climbing.png": 45118,
      "./Weakness.png": 45121,
      "./X-Ray Vision.png": 45129
    };

    function Ri(ii) {
      var ui = Wi(ii);
      return Ui(ui)
    }

    function Wi(ii) {
      if (!Ui.o(ei, ii)) {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }
      return ei[ii]
    }
    Ri.keys = function() {
      return Object.keys(ei)
    }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 44568
  },
  45144: (ii, ui, Ui) => {
    var ei = {
      "./arrow.png": 45152,
      "./bubble.png": 45155,
      "./critical_hit.png": 45162,
      "./drift.png": 45170,
      "./effect_5.png": 45173,
      "./fishingFishSilhouette.png": 45175,
      "./generic_2.png": 45181,
      "./glint.png": 45189,
      "./heart.png": 45192,
      "./pixel_puff_6.png": 45201,
      "./scary_face.png": 45205,
      "./snowflake.png": 45214,
      "./soul_0.png": 45223,
      "./square_particle.png": 45228,
      "./z-particle.png": 45237
    };

    function Ri(ii) {
      var ui = Wi(ii);
      return Ui(ui)
    }

    function Wi(ii) {
      if (!Ui.o(ei, ii)) {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }
      return ei[ii]
    }
    Ri.keys = function() {
      return Object.keys(ei)
    }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 45144
  },
  44327: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      iconPackKib: () => Pi,
      loadIconPack: () => Gi,
      packedBlockTexture: () => vi,
      packedItemSprite: () => Si
    });
    let ei = null,
      Ri = null,
      Wi = null;
    const mi = new Map,
      li = new Set;

    function Gi() {
      const ii = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Wi ??= (async () => {
        const ui = await fetch(`${Ui.p}${ii}`, {
          priority: "low"
        });
        if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
        const Wi = await ui.blob(),
          mi = new DataView(await Wi.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          li = JSON.parse(await Wi.slice(4, 4 + mi).text());
        let Gi = 4 + mi;
        const Ii = ii => {
            const ui = new Map;
            for (const [Ui, ei] of ii) ui.set(Ui, {
              start: Gi,
              end: Gi + ei
            }), Gi += ei;
            return ui
          },
          vi = Ii(li.blocks),
          Si = Ii(li.items);
        if (Gi !== Wi.size) throw new Error(`its header lists ${Gi} bytes of its ${Wi.size}`);
        return ei = Wi, Ri = {
          blocks: vi,
          items: Si
        }, !0
      })().catch((ii => (Wi = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ii), !1))), Wi
    }

    function Ii(ii, ui, Ui) {
      if (null === Ui) return null;
      const Wi = `${ii}/${ui}`;
      if (null === ei || null === Ri) return li.add(Wi), Ui;
      const Gi = mi.get(Wi);
      if (void 0 !== Gi) return Gi;
      const Ii = Ri[ii].get(ui);
      if (void 0 === Ii || li.has(Wi)) return Ui;
      const vi = URL.createObjectURL(ei.slice(Ii.start, Ii.end, "image/png"));
      return mi.set(Wi, vi), vi
    }

    function vi(ii, ui) {
      return Ii("blocks", ii, ui)
    }

    function Si(ii, ui) {
      return Ii("items", ii, ui)
    }

    function Pi() {
      return null === ei ? 0 : Math.round(ei.size / 1024)
    }
  },
  44560: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      blockTextureUrl: () => Zi,
      followBundledTextures: () => li,
      ingameIconUrl: () => Pi,
      itemSpriteUrl: () => Si,
      notFoundUrl: () => Di,
      particleUrl: () => Xi
    });
    var ei = Ui(41748),
      Ri = Ui(2622),
      Wi = Ui(3045),
      mi = Ui(6473);

    function li() {
      (0, Wi.s)((() => {
        (0, Ri.d)()
      }))
    }

    function Gi(ii, ui) {
      const Ui = (0, Wi.o)();
      if (null === Ui) return null;
      try {
        return Ui.getDefaultTexture(ii, ui).url
      } catch {
        return null
      }
    }
    var Ii = Ui(44327);

    function vi(ii, ui) {
      return `${Ui.p}${ii}${encodeURIComponent(ui)}.png`
    }

    function Si(ii) {
      var ui;
      const Ui = "static/items/ad9353f60fca701e/";
      return (0, ei.e)(ii) ? null !== (ui = function(ii) {
        return Gi(ii, mi.h.ITEM)
      }(ii)) && void 0 !== ui ? ui : (0, Ii.packedItemSprite)(ii, vi(Ui, ii)) : null
    }

    function Pi(ii) {
      try {
        return Ui(44568)(`./${ii}.png`)
      } catch {
        return null
      }
    }

    function Di() {
      return Ui(45135)
    }

    function Zi(ii) {
      var ui;
      const Ui = "static/blocks/859d5f5875d82f47/";
      return ii.includes("[") ? null : null !== (ui = function(ii) {
        return Gi(ii, mi.h.BLOCK)
      }(ii)) && void 0 !== ui ? ui : (0, Ii.packedBlockTexture)(ii, vi(Ui, ii))
    }

    function Xi(ii) {
      try {
        return Ui(45144)(`./${ii}.png`)
      } catch {
        return null
      }
    }
  },
  44576: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44584: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44591: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44593: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44596: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44603: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44605: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44607: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44615: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44618: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44627: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44632: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44640: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44643: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44652: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44661: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44665: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44673: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44677: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44679: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44682: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44690: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44699: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44704: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44709: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44718: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44725: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44731: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44735: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44743: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44750: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44754: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44761: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44769: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44773: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44775: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44783: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44789: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44798: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44801: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44803: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44806: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44813: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44821: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44826: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44829: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44834: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44842: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44847: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44852: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44861: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44870: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44875: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44883: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44890: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44897: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44906: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44914: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44916: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44919: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44927: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44930: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44937: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44943: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44952: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44961: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44965: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44967: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44976: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44980: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44988: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44992: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44996: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45e3: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45004: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45006: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45012: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45015: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45024: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45033: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45039: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45046: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45054: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45057: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45064: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45066: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45071: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45079: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45087: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45095: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45103: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45105: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45113: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45118: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45121: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45129: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45152: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45155: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45162: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45170: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45173: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45175: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45181: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45189: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45192: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45201: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45205: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45214: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45223: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45228: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45237: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45135: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);