export const id = 103;
export const ids = [103];
export const modules = {
  10137: (tt, rt, Bt) => {
    if (Bt.d(rt, {
        c: () => Yt,
        f: () => St,
        g: () => gt,
        h: () => Nt,
        l: () => Qt,
        p: () => ft
      }), 55 == Bt.j) var kt = Bt(10144);
    const St = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Nt = ["Blade", "Guard", "Handle"],
      gt = {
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
      Lt = 4,
      Yt = "Coal",
      Dt = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      dt = 1.15,
      xt = 1.35,
      nt = .06,
      Ut = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: tt => `${Ot(.06*tt)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: tt => `Mobs you slay drop ${Math.round(4*tt)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: tt => `${Ot(.12*tt)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: tt => `+${Ot(.2*tt)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: tt => `${Ot(.15*tt)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: tt => `Heal ${Ot(.06*tt)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: tt => `${Ot(.1*tt)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Mt = {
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
      it = 55 == Bt.j ? kt.e : null,
      Wt = "skyblock:forged:";

    function ft(tt, rt) {
      return `${tt} ${rt}`
    }
    St.flatMap((tt => Nt.map((rt => ft(tt, rt)))));

    function Kt(tt) {
      let {
        blade: rt,
        guard: Bt,
        handle: kt
      } = tt;
      return `${Wt}${rt.toLowerCase()}-${Bt.toLowerCase()}-${kt.toLowerCase()}`
    }

    function Zt(tt) {
      if (! function(tt) {
          return "string" === typeof tt && tt.startsWith(Wt)
        }(tt)) return null;
      const rt = tt.slice(Wt.length).split("-").map((tt => St.find((rt => rt.toLowerCase() === tt))));
      return 3 !== rt.length || rt.includes(void 0) ? null : {
        blade: rt[0],
        guard: rt[1],
        handle: rt[2]
      }
    }
    const Xt = new Map;

    function Qt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : it;
      const kt = "string" === typeof tt ? Zt(tt) : tt;
      if (null === kt) return null;
      const St = Kt(kt),
        Yt = Bt === it ? Xt.get(St) : void 0;
      if (void 0 !== Yt) return Yt;
      const Wt = function(tt, rt) {
        var Bt, kt, St, Yt, it, Wt, ft, Zt, Xt;
        const {
          blade: Qt,
          guard: Pt,
          handle: ct
        } = tt, bt = gt, mt = Qt === Pt && Pt === ct, yt = ht((1 + bt[Qt].bladeDamage) * (mt ? 1 + nt : 1)), Ft = null !== (Bt = rt.damageMultiplier) && void 0 !== Bt ? Bt : yt, pt = null !== (kt = rt.cooldownMultiplier) && void 0 !== kt ? kt : bt[ct].handleCooldown, st = null !== (St = rt.knockbackMultiplier) && void 0 !== St ? St : ht(1 + bt[ct].handleKnockback), Ct = null !== (Yt = rt.reachBonus) && void 0 !== Yt ? Yt : bt[ct].handleReach, Vt = null !== (it = rt.damageReduction) && void 0 !== it ? it : bt[Pt].guardReduction, Tt = null !== (Wt = rt.traits) && void 0 !== Wt ? Wt : function(tt) {
          const rt = {},
            Bt = {};
          for (const Lt of Nt) {
            var kt, St;
            const Nt = gt[wt(tt, Lt)].trait;
            null !== Nt && (rt[Nt] = (null !== (kt = rt[Nt]) && void 0 !== kt ? kt : 0) + Dt[Lt], Bt[Nt] = (null !== (St = Bt[Nt]) && void 0 !== St ? St : 0) + 1)
          }
          for (const Nt of Object.keys(rt)) {
            const tt = 3 === Bt[Nt] ? xt : 2 === Bt[Nt] ? dt : 1;
            rt[Nt] = ht(rt[Nt] * tt)
          }
          return rt
        }(tt), ut = null !== (ft = rt.ability) && void 0 !== ft ? ft : null, Jt = void 0 !== rt.name, At = null !== (Zt = rt.name) && void 0 !== Zt ? Zt : mt ? `Pure ${Qt} Sword` : `${bt[Pt].epithet} ${Qt} Sword`, qt = null !== (Xt = rt.lore) && void 0 !== Xt ? Xt : `Forged by the Forge Mother from a ${Qt.toLowerCase()} blade, ${Pt.toLowerCase()} guard and ${ct.toLowerCase()} handle.`, zt = function(tt) {
          let {
            blade: rt,
            guard: Bt,
            handle: kt
          } = tt;
          const St = gt;
          return Lt * (St[rt].value + St[Bt].value + St[kt].value)
        }(tt), lt = bt[Qt].value + bt[Pt].value + bt[ct].value, ot = Jt ? "Tier 5" : lt <= 4 ? "Tier 1" : lt <= 8 ? "Tier 2" : lt <= 14 ? "Tier 3" : lt <= 22 ? "Tier 4" : "Tier 5", et = [];
        1 !== Ft && et.push(`${jt(Ft-1)} damage`);
        1 !== pt && et.push(`${Ot(1/pt-1)} faster strikes`);
        1 !== st && et.push(`${jt(st-1)} knockback`);
        Ct > 0 && et.push(`+${Ct} reach`);
        Vt > 0 && et.push(`${Ot(Vt)} less damage taken while held`);
        const Ht = [];
        for (const Nt of Object.keys(Tt)) Ht.push(`${Ut[Nt].name}: ${Ut[Nt].describe(Tt[Nt])}`);
        null !== ut && Ht.push(`${Mt[ut].name}: ${Mt[ut].description}`);
        return et.push(...Ht), {
          id: Kt(tt),
          parts: tt,
          baseSword: bt[Qt].baseSword,
          displayName: At,
          lore: qt,
          properties: et,
          effects: Ht,
          named: Jt,
          damageMultiplier: Ft,
          cooldownMultiplier: pt,
          knockbackMultiplier: st,
          reachBonus: Ct,
          damageReduction: Vt,
          traits: Tt,
          ability: ut,
          coalCost: zt,
          enchantmentTier: ot,
          powerMultiplier: ht(Ft / pt)
        }
      }(kt, null !== (rt = Bt[St]) && void 0 !== rt ? rt : {});
      return Bt === it && Xt.set(St, Wt), Wt
    }

    function wt(tt, rt) {
      return "Blade" === rt ? tt.blade : "Guard" === rt ? tt.guard : tt.handle
    }

    function ht(tt) {
      return Math.round(100 * tt) / 100
    }

    function Ot(tt) {
      return `${Math.round(100*tt)}%`
    }

    function jt(tt) {
      return `${tt>=0?"+":""}${Ot(tt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);