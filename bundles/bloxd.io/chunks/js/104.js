export const id = 104;
export const ids = [104];
export const modules = {
  10525: (ww, dw, xw) => {
    if (xw.d(dw, {
        c: () => Ww,
        f: () => Kw,
        i: () => vw,
        m: () => ow,
        p: () => Nw,
        s: () => Mw
      }), 56 == xw.j) var sw = xw(10532);
    const Kw = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      ow = ["Blade", "Guard", "Handle"],
      vw = {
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
      Ow = 4,
      Ww = "Coal",
      Sw = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Cw = 1.15,
      Hw = 1.35,
      bw = .06,
      mw = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ww => `${Ew(.06*ww)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ww => `Mobs you slay drop ${Math.round(4*ww)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ww => `${Ew(.12*ww)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ww => `+${Ew(.2*ww)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ww => `${Ew(.15*ww)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ww => `Heal ${Ew(.06*ww)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ww => `${Ew(.1*ww)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Dw = {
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
      Yw = 56 == xw.j ? sw.c : null,
      tw = "skyblock:forged:";

    function Mw(ww, dw) {
      return `${ww} ${dw}`
    }
    Kw.flatMap((ww => ow.map((dw => Mw(ww, dw)))));

    function nw(ww) {
      let {
        blade: dw,
        guard: xw,
        handle: sw
      } = ww;
      return `${tw}${dw.toLowerCase()}-${xw.toLowerCase()}-${sw.toLowerCase()}`
    }

    function Vw(ww) {
      if (! function(ww) {
          return "string" === typeof ww && ww.startsWith(tw)
        }(ww)) return null;
      const dw = ww.slice(tw.length).split("-").map((ww => Kw.find((dw => dw.toLowerCase() === ww))));
      return 3 !== dw.length || dw.includes(void 0) ? null : {
        blade: dw[0],
        guard: dw[1],
        handle: dw[2]
      }
    }
    const Iw = new Map;

    function Nw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yw;
      const sw = "string" === typeof ww ? Vw(ww) : ww;
      if (null === sw) return null;
      const Kw = nw(sw),
        Ww = xw === Yw ? Iw.get(Kw) : void 0;
      if (void 0 !== Ww) return Ww;
      const tw = function(ww, dw) {
        var xw, sw, Kw, Ww, Yw, tw, Mw, Vw, Iw;
        const {
          blade: Nw,
          guard: Jw,
          handle: pw
        } = ww, Tw = vw, Uw = Nw === Jw && Jw === pw, iw = yw((1 + Tw[Nw].bladeDamage) * (Uw ? 1 + bw : 1)), aw = null !== (xw = dw.damageMultiplier) && void 0 !== xw ? xw : iw, Aw = null !== (sw = dw.cooldownMultiplier) && void 0 !== sw ? sw : Tw[pw].handleCooldown, jw = null !== (Kw = dw.knockbackMultiplier) && void 0 !== Kw ? Kw : yw(1 + Tw[pw].handleKnockback), hw = null !== (Ww = dw.reachBonus) && void 0 !== Ww ? Ww : Tw[pw].handleReach, qw = null !== (Yw = dw.damageReduction) && void 0 !== Yw ? Yw : Tw[Jw].guardReduction, uw = null !== (tw = dw.traits) && void 0 !== tw ? tw : function(ww) {
          const dw = {},
            xw = {};
          for (const Ow of ow) {
            var sw, Kw;
            const ow = vw[Pw(ww, Ow)].trait;
            null !== ow && (dw[ow] = (null !== (sw = dw[ow]) && void 0 !== sw ? sw : 0) + Sw[Ow], xw[ow] = (null !== (Kw = xw[ow]) && void 0 !== Kw ? Kw : 0) + 1)
          }
          for (const ow of Object.keys(dw)) {
            const ww = 3 === xw[ow] ? Hw : 2 === xw[ow] ? Cw : 1;
            dw[ow] = yw(dw[ow] * ww)
          }
          return dw
        }(ww), rw = null !== (Mw = dw.ability) && void 0 !== Mw ? Mw : null, lw = void 0 !== dw.name, kw = null !== (Vw = dw.name) && void 0 !== Vw ? Vw : Uw ? `Pure ${Nw} Sword` : `${Tw[Jw].epithet} ${Nw} Sword`, Qw = null !== (Iw = dw.lore) && void 0 !== Iw ? Iw : `Forged by the Forge Mother from a ${Nw.toLowerCase()} blade, ${Jw.toLowerCase()} guard and ${pw.toLowerCase()} handle.`, Rw = function(ww) {
          let {
            blade: dw,
            guard: xw,
            handle: sw
          } = ww;
          const Kw = vw;
          return Ow * (Kw[dw].value + Kw[xw].value + Kw[sw].value)
        }(ww), zw = Tw[Nw].value + Tw[Jw].value + Tw[pw].value, ew = lw ? "Tier 5" : zw <= 4 ? "Tier 1" : zw <= 8 ? "Tier 2" : zw <= 14 ? "Tier 3" : zw <= 22 ? "Tier 4" : "Tier 5", Gw = [];
        1 !== aw && Gw.push(`${fw(aw-1)} damage`);
        1 !== Aw && Gw.push(`${Ew(1/Aw-1)} faster strikes`);
        1 !== jw && Gw.push(`${fw(jw-1)} knockback`);
        hw > 0 && Gw.push(`+${hw} reach`);
        qw > 0 && Gw.push(`${Ew(qw)} less damage taken while held`);
        const Fw = [];
        for (const ow of Object.keys(uw)) Fw.push(`${mw[ow].name}: ${mw[ow].describe(uw[ow])}`);
        null !== rw && Fw.push(`${Dw[rw].name}: ${Dw[rw].description}`);
        return Gw.push(...Fw), {
          id: nw(ww),
          parts: ww,
          baseSword: Tw[Nw].baseSword,
          displayName: kw,
          lore: Qw,
          properties: Gw,
          effects: Fw,
          named: lw,
          damageMultiplier: aw,
          cooldownMultiplier: Aw,
          knockbackMultiplier: jw,
          reachBonus: hw,
          damageReduction: qw,
          traits: uw,
          ability: rw,
          coalCost: Rw,
          enchantmentTier: ew,
          powerMultiplier: yw(aw / Aw)
        }
      }(sw, null !== (dw = xw[Kw]) && void 0 !== dw ? dw : {});
      return xw === Yw && Iw.set(Kw, tw), tw
    }

    function Pw(ww, dw) {
      return "Blade" === dw ? ww.blade : "Guard" === dw ? ww.guard : ww.handle
    }

    function yw(ww) {
      return Math.round(100 * ww) / 100
    }

    function Ew(ww) {
      return `${Math.round(100*ww)}%`
    }

    function fw(ww) {
      return `${ww>=0?"+":""}${Ew(ww)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);