export const id = 104;
export const ids = [104];
export const modules = {
  10431: (hh, bh, Bh) => {
    if (Bh.d(bh, {
        e: () => Zh,
        g: () => Vh,
        i: () => Oh,
        m: () => kh,
        q: () => lh,
        r: () => Xh
      }), 56 == Bh.j) var xh = Bh(10438);
    const Vh = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      kh = ["Blade", "Guard", "Handle"],
      Oh = {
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
      vh = 4,
      Zh = "Coal",
      Rh = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      nh = 1.15,
      oh = 1.35,
      Wh = .06,
      Th = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: hh => `${Yh(.06*hh)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: hh => `Mobs you slay drop ${Math.round(4*hh)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: hh => `${Yh(.12*hh)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: hh => `+${Yh(.2*hh)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: hh => `${Yh(.15*hh)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: hh => `Heal ${Yh(.06*hh)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: hh => `${Yh(.1*hh)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Hh = {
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
      th = 56 == Bh.j ? xh.c : null,
      fh = "skyblock:forged:";

    function Xh(hh, bh) {
      return `${hh} ${bh}`
    }
    Vh.flatMap((hh => kh.map((bh => Xh(hh, bh)))));

    function Kh(hh) {
      let {
        blade: bh,
        guard: Bh,
        handle: xh
      } = hh;
      return `${fh}${bh.toLowerCase()}-${Bh.toLowerCase()}-${xh.toLowerCase()}`
    }

    function mh(hh) {
      if (! function(hh) {
          return "string" === typeof hh && hh.startsWith(fh)
        }(hh)) return null;
      const bh = hh.slice(fh.length).split("-").map((hh => Vh.find((bh => bh.toLowerCase() === hh))));
      return 3 !== bh.length || bh.includes(void 0) ? null : {
        blade: bh[0],
        guard: bh[1],
        handle: bh[2]
      }
    }
    const wh = new Map;

    function lh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : th;
      const xh = "string" === typeof hh ? mh(hh) : hh;
      if (null === xh) return null;
      const Vh = Kh(xh),
        Zh = Bh === th ? wh.get(Vh) : void 0;
      if (void 0 !== Zh) return Zh;
      const fh = function(hh, bh) {
        var Bh, xh, Vh, Zh, th, fh, Xh, mh, wh;
        const {
          blade: lh,
          guard: Lh,
          handle: ph
        } = hh, dh = Oh, Ih = lh === Lh && Lh === ph, Jh = ih((1 + dh[lh].bladeDamage) * (Ih ? 1 + Wh : 1)), Sh = null !== (Bh = bh.damageMultiplier) && void 0 !== Bh ? Bh : Jh, ah = null !== (xh = bh.cooldownMultiplier) && void 0 !== xh ? xh : dh[ph].handleCooldown, Nh = null !== (Vh = bh.knockbackMultiplier) && void 0 !== Vh ? Vh : ih(1 + dh[ph].handleKnockback), gh = null !== (Zh = bh.reachBonus) && void 0 !== Zh ? Zh : dh[ph].handleReach, Fh = null !== (th = bh.damageReduction) && void 0 !== th ? th : dh[Lh].guardReduction, sh = null !== (fh = bh.traits) && void 0 !== fh ? fh : function(hh) {
          const bh = {},
            Bh = {};
          for (const vh of kh) {
            var xh, Vh;
            const kh = Oh[Ch(hh, vh)].trait;
            null !== kh && (bh[kh] = (null !== (xh = bh[kh]) && void 0 !== xh ? xh : 0) + Rh[vh], Bh[kh] = (null !== (Vh = Bh[kh]) && void 0 !== Vh ? Vh : 0) + 1)
          }
          for (const kh of Object.keys(bh)) {
            const hh = 3 === Bh[kh] ? oh : 2 === Bh[kh] ? nh : 1;
            bh[kh] = ih(bh[kh] * hh)
          }
          return bh
        }(hh), qh = null !== (Xh = bh.ability) && void 0 !== Xh ? Xh : null, zh = void 0 !== bh.name, ch = null !== (mh = bh.name) && void 0 !== mh ? mh : Ih ? `Pure ${lh} Sword` : `${dh[Lh].epithet} ${lh} Sword`, Dh = null !== (wh = bh.lore) && void 0 !== wh ? wh : `Forged by the Forge Mother from a ${lh.toLowerCase()} blade, ${Lh.toLowerCase()} guard and ${ph.toLowerCase()} handle.`, jh = function(hh) {
          let {
            blade: bh,
            guard: Bh,
            handle: xh
          } = hh;
          const Vh = Oh;
          return vh * (Vh[bh].value + Vh[Bh].value + Vh[xh].value)
        }(hh), eh = dh[lh].value + dh[Lh].value + dh[ph].value, Gh = zh ? "Tier 5" : eh <= 4 ? "Tier 1" : eh <= 8 ? "Tier 2" : eh <= 14 ? "Tier 3" : eh <= 22 ? "Tier 4" : "Tier 5", yh = [];
        1 !== Sh && yh.push(`${Qh(Sh-1)} damage`);
        1 !== ah && yh.push(`${Yh(1/ah-1)} faster strikes`);
        1 !== Nh && yh.push(`${Qh(Nh-1)} knockback`);
        gh > 0 && yh.push(`+${gh} reach`);
        Fh > 0 && yh.push(`${Yh(Fh)} less damage taken while held`);
        const Ph = [];
        for (const kh of Object.keys(sh)) Ph.push(`${Th[kh].name}: ${Th[kh].describe(sh[kh])}`);
        null !== qh && Ph.push(`${Hh[qh].name}: ${Hh[qh].description}`);
        return yh.push(...Ph), {
          id: Kh(hh),
          parts: hh,
          baseSword: dh[lh].baseSword,
          displayName: ch,
          lore: Dh,
          properties: yh,
          effects: Ph,
          named: zh,
          damageMultiplier: Sh,
          cooldownMultiplier: ah,
          knockbackMultiplier: Nh,
          reachBonus: gh,
          damageReduction: Fh,
          traits: sh,
          ability: qh,
          coalCost: jh,
          enchantmentTier: Gh,
          powerMultiplier: ih(Sh / ah)
        }
      }(xh, null !== (bh = Bh[Vh]) && void 0 !== bh ? bh : {});
      return Bh === th && wh.set(Vh, fh), fh
    }

    function Ch(hh, bh) {
      return "Blade" === bh ? hh.blade : "Guard" === bh ? hh.guard : hh.handle
    }

    function ih(hh) {
      return Math.round(100 * hh) / 100
    }

    function Yh(hh) {
      return `${Math.round(100*hh)}%`
    }

    function Qh(hh) {
      return `${hh>=0?"+":""}${Yh(hh)}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);