export const id = 102;
export const ids = [102];
export const modules = {
  9901: (kk, mk, Gk) => {
    if (Gk.d(mk, {
        e: () => Jk,
        h: () => hk,
        i: () => xk,
        m: () => ck,
        o: () => Ck,
        p: () => gk
      }), 54 == Gk.j) var Qk = Gk(9903);
    const hk = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      ck = ["Blade", "Guard", "Handle"],
      xk = {
        Wood: {
          material: "Wood",
          baseSword: "Wood Sword",
          value: 1,
          epithet: "Timber",
          palette: ["#b88a52", "#7d5a32", "#3d2a14"],
          trait: null,
          bladeDamage: 0,
          guardReduction: 0,
          handleCooldown: 1,
          handleKnockback: 0,
          handleReach: 0
        },
        Stone: {
          material: "Stone",
          baseSword: "Stone Sword",
          value: 1,
          epithet: "Flint",
          palette: ["#a3a3a3", "#6e6e6e", "#333333"],
          trait: null,
          bladeDamage: .03,
          guardReduction: .02,
          handleCooldown: .98,
          handleKnockback: .05,
          handleReach: 0
        },
        Iron: {
          material: "Iron",
          baseSword: "Iron Sword",
          value: 2,
          epithet: "Ironclad",
          palette: ["#e6e6e6", "#a8a8a8", "#444444"],
          trait: "defence",
          bladeDamage: .06,
          guardReduction: .05,
          handleCooldown: .95,
          handleKnockback: .1,
          handleReach: 0
        },
        Gold: {
          material: "Gold",
          baseSword: "Gold Sword",
          value: 2,
          epithet: "Gilded",
          palette: ["#ffe766", "#e0a91d", "#6b4a07"],
          trait: "coins",
          bladeDamage: .07,
          guardReduction: .04,
          handleCooldown: .94,
          handleKnockback: .05,
          handleReach: 0
        },
        Diamond: {
          material: "Diamond",
          baseSword: "Diamond Sword",
          value: 4,
          epithet: "Brilliant",
          palette: ["#8ff5ec", "#2fbcb0", "#0d4f4a"],
          trait: "crit",
          bladeDamage: .12,
          guardReduction: .07,
          handleCooldown: .92,
          handleKnockback: .1,
          handleReach: 0
        },
        Moonstone: {
          material: "Moonstone",
          baseSword: "Moonstone Sword",
          value: 4,
          epithet: "Moonlit",
          palette: ["#d9d2ff", "#8f7fe0", "#352a73"],
          trait: "bossBane",
          bladeDamage: .15,
          guardReduction: .08,
          handleCooldown: .9,
          handleKnockback: .1,
          handleReach: .25
        },
        Magmasteel: {
          material: "Magmasteel",
          baseSword: "Magmasteel Sword",
          value: 8,
          epithet: "Molten",
          palette: ["#ffb347", "#e0461b", "#4f1208"],
          trait: "firePool",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .88,
          handleKnockback: .2,
          handleReach: .35
        },
        Sanguine: {
          material: "Sanguine",
          baseSword: "Sanguine Sword",
          value: 8,
          epithet: "Crimson",
          palette: ["#ff6b7a", "#b0172f", "#45040f"],
          trait: "lifesteal",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .87,
          handleKnockback: .15,
          handleReach: .35
        },
        Astral: {
          material: "Astral",
          baseSword: "Astral Sword",
          value: 10,
          epithet: "Starforged",
          palette: ["#9fd8ff", "#5a6bff", "#1c1550"],
          trait: "starfall",
          bladeDamage: .4,
          guardReduction: .12,
          handleCooldown: .83,
          handleKnockback: .2,
          handleReach: .5
        }
      },
      Hk = 4,
      Jk = "Coal",
      dk = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Zk = 1.15,
      jk = 1.35,
      Mk = .06,
      nk = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: kk => `${Lk(.06*kk)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: kk => `Mobs you slay drop ${Math.round(4*kk)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: kk => `${Lk(.12*kk)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: kk => `+${Lk(.2*kk)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: kk => `${Lk(.15*kk)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: kk => `Heal ${Lk(.06*kk)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: kk => `${Lk(.1*kk)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      ek = {
        eclipseField: {
          name: "Eclipse Field",
          description: "Right-click: slow every mob within 6 blocks for 3s",
          cooldownMs: 25e3
        },
        starfall: {
          name: "Meteor Shower",
          description: "Right-click: call five falling stars around you",
          cooldownMs: 3e4
        },
        magmaWave: {
          name: "Magma Wave",
          description: "Right-click: lay a line of fire pools ahead of you",
          cooldownMs: 2e4
        },
        bloodPact: {
          name: "Blood Pact",
          description: "Right-click: heal 30% of your health",
          cooldownMs: 4e4
        },
        moonDash: {
          name: "Moon Dash",
          description: "Right-click: dash forward, striking mobs you pass",
          cooldownMs: 12e3
        },
        warcry: {
          name: "Warcry",
          description: "Right-click: deal 30% more damage for 8s",
          cooldownMs: 35e3
        },
        quake: {
          name: "Quake",
          description: "Right-click: slam the ground, hurling mobs within 5 blocks",
          cooldownMs: 18e3
        },
        gildedEdge: {
          name: "Gilded Edge",
          description: "Right-click: your next 5 hits deal 50% more damage",
          cooldownMs: 25e3
        }
      },
      Xk = 54 == Gk.j ? Qk.b : null,
      Uk = "skyblock:forged:";

    function gk(kk, mk) {
      return `${kk} ${mk}`
    }
    hk.flatMap((kk => ck.map((mk => gk(kk, mk)))));

    function lk(kk) {
      let {
        blade: mk,
        guard: Gk,
        handle: Qk
      } = kk;
      return `${Uk}${mk.toLowerCase()}-${Gk.toLowerCase()}-${Qk.toLowerCase()}`
    }

    function pk(kk) {
      if (! function(kk) {
          return "string" === typeof kk && kk.startsWith(Uk)
        }(kk)) return null;
      const mk = kk.slice(Uk.length).split("-").map((kk => hk.find((mk => mk.toLowerCase() === kk))));
      return 3 !== mk.length || mk.includes(void 0) ? null : {
        blade: mk[0],
        guard: mk[1],
        handle: mk[2]
      }
    }
    const qk = new Map;

    function Ck(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk;
      const Qk = "string" === typeof kk ? pk(kk) : kk;
      if (null === Qk) return null;
      const hk = lk(Qk),
        Jk = Gk === Xk ? qk.get(hk) : void 0;
      if (void 0 !== Jk) return Jk;
      const Uk = function(kk, mk) {
        var Gk, Qk, hk, Jk, Xk, Uk, gk, pk, qk;
        const {
          blade: Ck,
          guard: Ik,
          handle: Tk
        } = kk, vk = xk, Sk = Ck === Ik && Ik === Tk, uk = Pk((1 + vk[Ck].bladeDamage) * (Sk ? 1 + Mk : 1)), Dk = null !== (Gk = mk.damageMultiplier) && void 0 !== Gk ? Gk : uk, ak = null !== (Qk = mk.cooldownMultiplier) && void 0 !== Qk ? Qk : vk[Tk].handleCooldown, wk = null !== (hk = mk.knockbackMultiplier) && void 0 !== hk ? hk : Pk(1 + vk[Tk].handleKnockback), Ek = null !== (Jk = mk.reachBonus) && void 0 !== Jk ? Jk : vk[Tk].handleReach, Yk = null !== (Xk = mk.damageReduction) && void 0 !== Xk ? Xk : vk[Ik].guardReduction, Ok = null !== (Uk = mk.traits) && void 0 !== Uk ? Uk : function(kk) {
          const mk = {},
            Gk = {};
          for (const Hk of ck) {
            var Qk, hk;
            const ck = xk[Rk(kk, Hk)].trait;
            null !== ck && (mk[ck] = (null !== (Qk = mk[ck]) && void 0 !== Qk ? Qk : 0) + dk[Hk], Gk[ck] = (null !== (hk = Gk[ck]) && void 0 !== hk ? hk : 0) + 1)
          }
          for (const ck of Object.keys(mk)) {
            const kk = 3 === Gk[ck] ? jk : 2 === Gk[ck] ? Zk : 1;
            mk[ck] = Pk(mk[ck] * kk)
          }
          return mk
        }(kk), Kk = null !== (gk = mk.ability) && void 0 !== gk ? gk : null, bk = void 0 !== mk.name, tk = null !== (pk = mk.name) && void 0 !== pk ? pk : Sk ? `Pure ${Ck} Sword` : `${vk[Ik].epithet} ${Ck} Sword`, Bk = null !== (qk = mk.lore) && void 0 !== qk ? qk : `Forged by the Forge Mother from a ${Ck.toLowerCase()} blade, ${Ik.toLowerCase()} guard and ${Tk.toLowerCase()} handle.`, Nk = function(kk) {
          let {
            blade: mk,
            guard: Gk,
            handle: Qk
          } = kk;
          const hk = xk;
          return Hk * (hk[mk].value + hk[Gk].value + hk[Qk].value)
        }(kk), Wk = vk[Ck].value + vk[Ik].value + vk[Tk].value, Vk = bk ? "Tier 5" : Wk <= 4 ? "Tier 1" : Wk <= 8 ? "Tier 2" : Wk <= 14 ? "Tier 3" : Wk <= 22 ? "Tier 4" : "Tier 5", zk = [];
        1 !== Dk && zk.push(`${ik(Dk-1)} damage`);
        1 !== ak && zk.push(`${Lk(1/ak-1)} faster strikes`);
        1 !== wk && zk.push(`${ik(wk-1)} knockback`);
        Ek > 0 && zk.push(`+${Ek} reach`);
        Yk > 0 && zk.push(`${Lk(Yk)} less damage taken while held`);
        const Ak = [];
        for (const ck of Object.keys(Ok)) Ak.push(`${nk[ck].name}: ${nk[ck].describe(Ok[ck])}`);
        null !== Kk && Ak.push(`${ek[Kk].name}: ${ek[Kk].description}`);
        return zk.push(...Ak), {
          id: lk(kk),
          parts: kk,
          baseSword: vk[Ck].baseSword,
          displayName: tk,
          lore: Bk,
          properties: zk,
          effects: Ak,
          named: bk,
          damageMultiplier: Dk,
          cooldownMultiplier: ak,
          knockbackMultiplier: wk,
          reachBonus: Ek,
          damageReduction: Yk,
          traits: Ok,
          ability: Kk,
          coalCost: Nk,
          enchantmentTier: Vk,
          powerMultiplier: Pk(Dk / ak)
        }
      }(Qk, null !== (mk = Gk[hk]) && void 0 !== mk ? mk : {});
      return Gk === Xk && qk.set(hk, Uk), Uk
    }

    function Rk(kk, mk) {
      return "Blade" === mk ? kk.blade : "Guard" === mk ? kk.guard : kk.handle
    }

    function Pk(kk) {
      return Math.round(100 * kk) / 100
    }

    function Lk(kk) {
      return `${Math.round(100*kk)}%`
    }

    function ik(kk) {
      return `${kk>=0?"+":""}${Lk(kk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);