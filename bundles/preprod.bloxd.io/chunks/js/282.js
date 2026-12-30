export const id = 282;
export const ids = [282];
export const modules = {
  39926: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Jm,
      g: () => Am,
      j: () => tm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(2062),
      nm = Qm(414),
      gm = Qm(4953),
      Ym = Qm(1469),
      cm = Qm(2798),
      Km = Qm(1934),
      ym = Qm(2895),
      em = Qm(4068),
      Fm = Qm(4131),
      bm = Qm(5557),
      Vm = Qm(4841),
      Dm = Qm(5799),
      um = Qm(6176),
      Pm = Qm(1375);

    function tm(mm, xm) {
      (0, cm.usePurchasesAllowed)(), (0, Dm.h)();
      const Qm = xm && (0, Om.d)(nm.g.id, Date.now());
      return (0, Vm.m)() && (!mm || Qm)
    }

    function Jm(mm) {
      let {
        waitingCount: xm,
        hasHyperRank: Qm,
        accruing: am
      } = mm;
      const {
        t: cm
      } = (0, Ym.A)(), em = tm(Qm, am), Vm = am && (0, Om.d)(nm.g.id, Date.now()), Dm = (0, um.f)(em && Vm);
      if (!em) return null;
      const Jm = () => {
          (0, bm.e)({
            productId: gm.i.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Zm = Xm()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Dm
        });
      return Qm ? (0, Pm.jsxs)("div", {
        className: Zm,
        children: [(0, Pm.jsxs)(Km.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Jm,
          children: [Fm.d, " ", cm("homePage:giftHyperRank")]
        }), Dm && (0, Pm.jsx)(um.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Pm.jsxs)("div", {
        className: Zm,
        children: [xm > 0 && (0, Pm.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === xm ? cm("seasonPass:hyperRewardWaiting") : cm("seasonPass:hyperRewardsWaiting", {
            count: xm
          })
        }), (0, Pm.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Pm.jsxs)(Km.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Am("seasonPass")
            },
            children: [(0, Pm.jsx)(ym.c, {}), " ", cm("homePage:getHyperRank")]
          }), xm > 0 && (0, Pm.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: xm
          })]
        }), Vm && (0, Pm.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Pm.jsxs)(Km._, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: cm("homePage:giftHyperRank"),
            onClick: Jm,
            children: [Fm.d, Dm ? (0, Pm.jsxs)(Pm.Fragment, {
              children: [(0, Pm.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", cm("homePage:giftHyperRank")]
              }), (0, Pm.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", cm("general:gift")]
              })]
            }) : (0, Pm.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", cm("general:gift")]
            })]
          }), Dm && (0, Pm.jsx)(um.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Am(mm) {
      (0, Om.d)(nm.g.id, Date.now()) ? (0, bm.e)({
        productId: gm.i.id,
        start: "me",
        source: mm
      }) : (0, em.t)({
        mode: "self",
        source: mm,
        openItem: "superRank"
      })
    }
  },
  39920: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => bx,
      i: () => cx,
      l: () => vx,
      o: () => Yx
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(5416),
      gm = Qm(3804),
      Ym = Qm(428);
    var cm = Qm(1469),
      Km = Qm(1805),
      ym = Qm(6015),
      em = Qm(5370),
      Fm = Qm(5364),
      bm = Qm(6055),
      Vm = Qm(1835),
      Dm = Qm(1577),
      um = Qm(3791),
      Pm = Qm(5818),
      tm = Qm(1394),
      Jm = Qm(5824),
      Am = Qm(2895);
    const Zm = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var km = Qm(39737);
    const om = 10,
      Sm = 20,
      Tm = 45,
      rm = 60,
      dm = 80,
      sm = {
        common: [{
          item: "Cooked Porkchop",
          amount: 32
        }, {
          item: "Steak",
          amount: 32
        }, {
          item: "Block of Coal",
          amount: 8
        }, {
          item: "Iron Bar",
          amount: 8
        }, {
          item: "Block of Iron",
          amount: 1
        }, {
          item: "Firecracker",
          amount: 16
        }, {
          item: "Aura XP Orb",
          amount: 8
        }, {
          item: "Iron Helmet",
          amount: 1
        }, {
          item: "Iron Chestplate",
          amount: 1
        }, {
          item: "Iron Leggings",
          amount: 1
        }, {
          item: "Iron Boots",
          amount: 1
        }, {
          item: "Iron Gauntlets",
          amount: 1
        }, {
          item: "Spiked Boots",
          amount: 1
        }, {
          item: "Iron Pickaxe",
          amount: 1
        }, {
          item: "Iron Axe",
          amount: 1
        }, {
          item: "Iron Spade",
          amount: 1
        }, {
          item: "Iron Sword",
          amount: 1
        }, {
          item: "Iron Hoe",
          amount: 1
        }, {
          item: "Iron Spikes",
          amount: 4
        }, {
          item: "Iron Bow",
          amount: 1
        }, {
          item: "Iron Crossbow",
          amount: 1
        }, {
          item: "Iron Enchanting Table",
          amount: 1
        }, {
          item: "Iron Hang Glider",
          amount: 1
        }, {
          item: "Iron Helmet",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: om
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: om
        }],
        uncommon: [{
          item: "Iron Spear",
          amount: 1
        }, {
          item: "Iron Dagger",
          amount: 1
        }, {
          item: "Iron Club",
          amount: 1
        }, {
          item: "Iron Whip",
          amount: 1
        }, {
          item: "Iron Boomerang",
          amount: 1
        }, {
          item: "Gold Helmet",
          amount: 1
        }, {
          item: "Gold Chestplate",
          amount: 1
        }, {
          item: "Gold Leggings",
          amount: 1
        }, {
          item: "Gold Boots",
          amount: 1
        }, {
          item: "Gold Gauntlets",
          amount: 1
        }, {
          item: "Gold Pickaxe",
          amount: 1
        }, {
          item: "Gold Axe",
          amount: 1
        }, {
          item: "Gold Spade",
          amount: 1
        }, {
          item: "Gold Sword",
          amount: 1
        }, {
          item: "Gold Hoe",
          amount: 1
        }, {
          item: "Gold Spikes",
          amount: 4
        }, {
          item: "Gold Bow",
          amount: 1
        }, {
          item: "Gold Crossbow",
          amount: 1
        }, {
          item: "Gold Enchanting Table",
          amount: 1
        }, {
          item: "Gold Hang Glider",
          amount: 1
        }, {
          item: "Gold Bar",
          amount: 8
        }, {
          item: "Block of Gold",
          amount: 1
        }, {
          item: "Aura XP Orb",
          amount: 16
        }, {
          item: "Gold Watermelon Slice",
          amount: 16
        }, {
          item: "Gold Melon Slice",
          amount: 16
        }, {
          item: "Gold Helmet",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: Sm
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: Sm
        }],
        rare: [{
          item: "Gold Spear",
          amount: 1
        }, {
          item: "Gold Dagger",
          amount: 1
        }, {
          item: "Gold Mace",
          amount: 1
        }, {
          item: "Gold Club",
          amount: 1
        }, {
          item: "Gold Whip",
          amount: 1
        }, {
          item: "Gold Boomerang",
          amount: 1
        }, {
          item: "Diamond Helmet",
          amount: 1
        }, {
          item: "Diamond Chestplate",
          amount: 1
        }, {
          item: "Diamond Leggings",
          amount: 1
        }, {
          item: "Diamond Boots",
          amount: 1
        }, {
          item: "Diamond Gauntlets",
          amount: 1
        }, {
          item: "Diamond Pickaxe",
          amount: 1
        }, {
          item: "Diamond Axe",
          amount: 1
        }, {
          item: "Diamond Spade",
          amount: 1
        }, {
          item: "Diamond Sword",
          amount: 1
        }, {
          item: "Diamond Hoe",
          amount: 1
        }, {
          item: "Diamond Spikes",
          amount: 4
        }, {
          item: "Diamond Bow",
          amount: 1
        }, {
          item: "Diamond Crossbow",
          amount: 1
        }, {
          item: "Diamond Enchanting Table",
          amount: 1
        }, {
          item: "Diamond Hang Glider",
          amount: 1
        }, {
          item: "Diamond",
          amount: 8
        }, {
          item: "Block of Diamond",
          amount: 1
        }, {
          item: "Aura XP Orb",
          amount: 32
        }, {
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: Tm
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: Tm
        }],
        epic: [{
          item: "Diamond Spear",
          amount: 1
        }, {
          item: "Diamond Dagger",
          amount: 1
        }, {
          item: "Diamond Club",
          amount: 1
        }, {
          item: "Diamond Mace",
          amount: 1
        }, {
          item: "Diamond Whip",
          amount: 1
        }, {
          item: "Diamond Boomerang",
          amount: 1
        }, {
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: rm
        }, {
          item: "Moonstone Pickaxe",
          amount: 1
        }, {
          item: "Moonstone Axe",
          amount: 1
        }, {
          item: "Iron Watermelon",
          amount: 1
        }],
        legendary: [{
          item: "Diamond Helmet",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Pickaxe",
          amount: 1
        }, {
          item: "Moonstone Axe",
          amount: 1
        }, {
          item: "Moonstone Spear",
          amount: 1
        }, {
          item: "Moonstone Dagger",
          amount: 1
        }, {
          item: "Moonstone Boomerang",
          amount: 1
        }, {
          item: "Moonstone Club",
          amount: 1
        }, {
          item: "Moonstone Mace",
          amount: 1
        }, {
          item: "Moonstone Whip",
          amount: 1
        }, {
          item: "Knight Sword",
          amount: 1
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Block of Moonstone",
          amount: 1
        }, {
          item: "Moonstone Pickaxe",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: dm
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: dm
        }]
      };

    function Gm(mm) {
      const xm = sm[mm];
      return xm.map((mm => ({
        loot: mm,
        probability: 1 / xm.length
      })))
    }
    var fm = Qm(5842),
      hm = Qm(1501),
      Um = Qm(7848),
      Nm = Qm(3062),
      wm = Qm(1375);
    const Im = new Intl.NumberFormat(hm.d.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function Em(mm) {
      return mm > 0 && mm < .001 ? `<${Im.format(.001)}` : Im.format(mm)
    }

    function Bm(mm) {
      let {
        open: xm,
        onToggle: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)();
      return (0, wm.jsx)(Nm.e, {
        className: "ItemOddsToggle",
        onClick: Qm,
        children: am(xm ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const pm = (0, am.memo)((function(mm) {
      let {
        note: xm,
        groups: Qm
      } = mm;
      const {
        t: am
      } = (0, cm.A)(), Xm = (0, Um.e)();
      return (0, wm.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": am("itemOdds:title"),
        tabIndex: 0,
        children: [(0, wm.jsx)("p", {
          className: "ItemOddsNote",
          children: xm
        }), (Xm ? Qm : Qm.slice(0, 1)).map((mm => (0, wm.jsxs)("section", {
          children: [(0, wm.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, wm.jsx)(fm.c, {
              tier: mm.rarity
            })
          }), void 0 !== mm.note && (0, wm.jsx)("p", {
            className: "ItemOddsNote",
            children: mm.note
          }), (0, wm.jsx)("ul", {
            className: "ItemOddsItems",
            children: mm.items.map(((mm, xm) => {
              let {
                name: Qm,
                probability: am
              } = mm;
              return (0, wm.jsxs)("li", {
                children: [(0, wm.jsx)("span", {
                  children: Qm
                }), (0, wm.jsx)("span", {
                  className: "ItemOddsChance",
                  children: Em(am)
                })]
              }, xm)
            }))
          })]
        }, mm.rarity)))]
      })
    }));

    function lm(mm) {
      let {
        tickets: xm,
        oddsOpen: Qm,
        onToggleOdds: am
      } = mm;
      return (0, wm.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, wm.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: xm.map((mm => {
            let [xm, Qm] = mm;
            return (0, wm.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [Qm, " ", (0, wm.jsx)(fm.c, {
                tier: xm
              })]
            }, xm)
          }))
        }), (0, wm.jsx)(Bm, {
          open: Qm,
          onToggle: am
        })]
      })
    }

    function Mm(mm) {
      let {
        tickets: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), Xm = (0, am.useMemo)((() => xm.map((mm => {
        let [xm] = mm;
        const am = function(mm) {
          const {
            enchantAtLevel: xm
          } = sm[mm].find((mm => void 0 !== mm.enchantAtLevel));
          return (0, km.g)(xm).flatMap((mm => {
            let {
              item: xm,
              weight: Qm
            } = mm;
            return Qm > 0 ? [{
              levels: Zm[xm],
              probability: Qm
            }] : []
          }))
        }(xm).map((mm => {
          let {
            levels: xm,
            probability: Qm
          } = mm;
          return `${xm}\xa0(${Em(Qm)})`
        }));
        return {
          rarity: xm,
          note: Qm("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: am.join(", ")
          }),
          items: Gm(xm).map((mm => {
            let {
              loot: {
                item: xm,
                amount: am,
                enchantAtLevel: Xm
              },
              probability: Om
            } = mm;
            const nm = void 0 === Xm ? xm : Qm("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: xm
            });
            return {
              name: 1 === am ? nm : Qm("seasonPassCurrencies:smpLotteryItemAmount", {
                item: nm,
                amount: am
              }),
              probability: Om
            }
          }))
        }
      }))), [xm, Qm]);
      return (0, wm.jsx)(pm, {
        note: Qm("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: Xm
      })
    }
    var im = Qm(6041),
      Wm = Qm(2798),
      jm = Qm(2196),
      qm = Qm(4998),
      zm = Qm(1934),
      Lm = Qm(7333),
      Cm = Qm(39441),
      Rm = Qm(5440),
      Hm = Qm(4813);

    function mx(mm) {
      let {
        reward: xm
      } = mm;
      const {
        t: Qm
      } = (0, cm.A)(), {
        userContext: am
      } = (0, tm.d)(), Xm = (0, Hm.d)(), Om = am.getOwnedCosmeticPacks(), nm = (0, ym.u)(xm);
      if ("cosmetic" !== xm.kind || null === xm.pack || !Om.includes(xm.pack) || null === nm) return null;
      const gm = function(mm, xm, Qm) {
        if (0 === Object.keys(Qm.cosmetics).length) return null === Qm.emote ? null : (0, Rm.v)(mm).includes(Qm.emote) ? [] : [
          ["emote", (0, Rm.f)(mm, Qm.emote)]
        ];
        return (0, Rm.r)(mm, Qm.cosmetics, xm)
      }(am, Om, nm);
      if (null === gm) return null;
      const Ym = 0 === gm.length;
      return (0, wm.jsxs)(zm.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Ym,
        onClick: () => {
          (0, Cm.e)(am, gm), Xm()
        },
        children: [Ym && (0, wm.jsx)(Vm.d, {
          name: "check"
        }), Qm(Ym ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var xx = Qm(39924),
      Qx = Qm(39926),
      ax = Qm(6049);

    function Xx(mm) {
      let {
        reward: xm,
        rewardKey: Qm,
        tileState: Xm,
        claiming: Om,
        hasHyperRank: nm,
        skipPrice: gm,
        confirmedSkipPrice: Ym,
        boostChoice: Km,
        onClaim: ym,
        closePreview: em,
        reopenPreview: Fm
      } = mm;
      const {
        t: bm,
        selectedLanguage: Dm
      } = (0, cm.A)(), um = (0, Wm.usePurchasesAllowed)(), [Pm, tm] = (0, am.useState)(!1), [Jm, Zm] = (0, am.useState)(null), km = (0, am.useRef)(!1), om = (0, am.useRef)(!0), Sm = (0, am.useRef)(Qm);
      Sm.current = Qm;
      const {
        tier: Tm
      } = Qm, rm = (0, ax.e)(xm);
      (0, am.useEffect)((() => (om.current = !0, () => {
        om.current = !1
      })), []), (0, am.useEffect)((() => {
        null === Ym || km.current || (km.current = !0, tm(!0), (0, xx.e)(Tm, Ym).then((mm => {
          om.current ? (tm(!1), Zm(mm)) : null !== mm && jm.i.showMessage({
            translationKey: mm
          })
        })))
      }), [Ym, Tm]);
      return (0, wm.jsxs)(wm.Fragment, {
        children: [(0, wm.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Xm && (0, wm.jsx)(mx, {
            reward: xm
          }), "claimable" === Xm && (0, wm.jsx)(zm.l, {
            loading: Om,
            padDefaultFocus: !0,
            onClick: () => {
              ym(Km ? "use" : void 0)
            },
            children: bm(Km ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== gm || Pm) && (0, wm.jsx)(zm.l, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Pm,
            padDefaultFocus: !0,
            onClick: () => {
              null !== gm && (async mm => {
                em();
                const Qm = await (0, xx.d)(bm, Dm.code, xm, Tm, mm);
                Fm(Qm ? mm : null)
              })(gm)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Tm}:${gm}`
            },
            children: (0, wm.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [bm("seasonPass:skipToTier", {
                tier: Tm
              }), (0, wm.jsx)("span", {
                children: "\xb7"
              }), (0, wm.jsx)(qm.j, {
                amount: null !== gm && void 0 !== gm ? gm : Ym
              })]
            })
          }), !nm && um && (0, wm.jsxs)(zm.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              em(), (0, Qx.g)(`seasonPassLocked:${rm}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: rm
            },
            children: [(0, wm.jsx)(Am.c, {}), " ", bm("homePage:getHyperRank")]
          })]
        }), "claimable" === Xm && Km && (0, wm.jsxs)(Nm.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Om,
          onClick: () => {
            const mm = Qm;
            ym("save").then((xm => {
              const Qm = Sm.current;
              xm && om.current && Qm.tier === mm.tier && Qm.track === mm.track && em()
            }))
          },
          children: [(0, wm.jsx)(Lm.d, {}), bm("seasonPass:saveForLater")]
        }), null !== Jm && (0, wm.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, wm.jsx)(Vm.d, {
            name: "triangle-exclamation"
          }), " ", bm(Jm)]
        })]
      })
    }
    var Ox = Qm(5425),
      nx = Qm(5778);
    let gx = null;

    function Yx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      vx((0, wm.jsx)(yx, {
        reward: mm,
        rewardKey: xm,
        confirmedSkipPrice: Qm
      }))
    }

    function vx(mm) {
      const xm = Km.NotificationProvider.showCustomPopup({
        body: mm
      });
      gx = xm, xm.getResult().finally((() => {
        gx === xm && (gx = null)
      }))
    }

    function cx() {
      var mm;
      null === (mm = gx) || void 0 === mm || mm.tearDownNotification()
    }
    const Kx = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function yx(mm) {
      var xm;
      let {
        reward: Qm,
        rewardKey: Xm,
        confirmedSkipPrice: gm
      } = mm;
      const {
        t: Ym,
        selectedLanguage: Km
      } = (0, cm.A)(), {
        userContext: um
      } = (0, tm.d)(), Jm = (0, Fm.i)("listen"), Zm = "loaded" === Jm.status ? Jm.view : null, km = (0, ym.y)(Qm), om = (0, am.useMemo)((() => null === km ? (0, ym.u)(Qm) : null), [Qm, km]), {
        tier: Sm,
        track: Tm
      } = Xm, rm = null !== Zm && Sm === Zm.config.tierCount, dm = null !== (xm = null === Zm || void 0 === Zm ? void 0 : Zm.tileState(Xm)) && void 0 !== xm ? xm : null, sm = (0, bm.c)((0, ym.q)(Qm)), Gm = (0, Ox.v)(), fm = (0, am.useMemo)((() => (0, ym.t)(Qm)), [Qm]), [hm, Um] = (0, am.useState)(!1), Nm = hm ? fm : null, Im = "superGemBonus" === Qm.kind && "claimed" === dm ? Qm.bundleSku : null, {
        bonuses: Em,
        loading: Bm
      } = (0, nx.b)(null !== Im), pm = null === Im ? void 0 : Em.get(Im), Wm = (null === pm || void 0 === pm ? void 0 : pm.track) === Tm ? "held" : dm;
      return (0, wm.jsxs)("div", {
        className: Om()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tm}`, {
          SeasonPassRewardPreviewFinal: rm,
          SeasonPassRewardPreviewLottery: null !== fm
        }),
        children: [(0, wm.jsx)(Dm.c, {
          children: (0, ym.n)(Qm, Ym, Km.code)
        }), (0, wm.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, wm.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ym("seasonPass:previewTier", {
              tier: Sm
            })
          }), (0, wm.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Tm ? (0, wm.jsx)(Am.c, {}) : (0, wm.jsx)(Vm.d, {
              name: "star"
            }), Ym("hyper" === Tm ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), rm && (0, wm.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Ym("seasonPass:finalReward")
          })]
        }), (0, wm.jsxs)("div", {
          className: Om()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== sm.src
          }),
          style: null !== sm.src ? {
            "--previewGameArt": `url("${sm.src}")`
          } : void 0,
          children: [null !== km && (0, wm.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, wm.jsx)(Pm.d, {
              profileEffect: km,
              name: um.getPlayerName(),
              cosmetics: um.getPlayerCosmetics()
            })
          }), null !== om && (0, wm.jsx)(bx, {
            outfit: om
          }), null !== Nm && (0, wm.jsx)(Mm, {
            tickets: Nm
          }), null === km && null === om && null === Nm && (0, wm.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, wm.jsx)(im.d, {
              reward: Qm
            })
          })]
        }), null !== fm && (0, wm.jsx)(lm, {
          tickets: fm,
          oddsOpen: hm,
          onToggleOdds: () => {
            Um(!hm)
          }
        }), null !== Zm && null !== dm && "empty" !== dm && (0, wm.jsxs)(wm.Fragment, {
          children: [!Bm && null !== Wm && "empty" !== Wm && (0, wm.jsxs)("div", {
            className: Om()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Wm}`),
            children: [(0, wm.jsx)(Vm.d, {
              name: Kx[Wm]
            }), ex(Ym, Zm, Xm, Wm, Qm)]
          }), (0, wm.jsx)(Xx, {
            reward: Qm,
            rewardKey: Xm,
            tileState: dm,
            claiming: "loaded" === Jm.status && Jm.claimingKeys.has((0, em.t)(Xm)),
            hasHyperRank: Zm.state.hasHyperRank,
            skipPrice: (0, em.o)(Zm) && ("free" === Tm || Zm.state.hasHyperRank) ? (0, nm.i)(Zm.config, Zm.state.xp, Sm) : null,
            confirmedSkipPrice: gm,
            boostChoice: (0, em.s)(Qm, Zm, Gm),
            onClaim: mm => Fm.b.claim(Xm, mm),
            closePreview: cx,
            reopenPreview: mm => {
              Yx(Qm, Xm, mm)
            }
          })]
        })]
      })
    }

    function ex(mm, xm, Qm, am, Xm) {
      let {
        tier: Om,
        track: nm
      } = Qm;
      const gm = "hyper" === nm && !xm.state.hasHyperRank;
      switch (am) {
        case "held":
          return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewHeld", {
            bonus: Xm.bonusGems.toLocaleString()
          }) : mm("seasonPass:claimed");
        case "claimed":
          return mm("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewClaimable") : mm("seasonPass:previewClaimable");
        case "needsHyper":
          return mm("seasonPass:previewNeedsHyper");
        default:
          return (0, em.o)(xm) ? mm(gm ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Om
          }) : mm("seasonPass:seasonOver")
      }
    }

    function Fx(mm) {
      return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
      var xm
    }

    function bx(mm) {
      let {
        outfit: xm,
        fallback: Qm
      } = mm;
      const {
        userContext: Xm
      } = (0, tm.d)(), Om = (0, am.useRef)(null), {
        previewEmote: nm,
        playEmote: Ym
      } = (0, Jm.f)(), [cm, Km] = (0, am.useState)(!1), ym = xm.emote, em = Fx(xm.cosmetics.cape) || Fx(xm.cosmetics.back) ? gm.c.showcase.yaw : null;
      return cm && void 0 !== Qm ? Qm : (0, wm.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, wm.jsx)(um.b, {
          ref: Om,
          framing: "showcase",
          forcedCosmetics: xm.cosmetics,
          turntableFromYaw: em,
          tY: nm.id,
          emotePlaySeq: nm.seq,
          onReady: () => {
            var mm, xm;
            null === (mm = Om.current) || void 0 === mm || mm.resetCamera(), null === (xm = Om.current) || void 0 === xm || xm.setAllCosmetics(Xm.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== ym && Ym(ym)
          },
          onSetupFailed: () => {
            Km(!0)
          }
        })
      })
    }
  },
  39924: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      e: () => Fm
    });
    Qm(6185);
    var am = Qm(54),
      Xm = Qm(1969),
      Om = Qm(5522),
      nm = Qm(6015),
      gm = Qm(5364),
      Ym = Qm(5597),
      cm = Qm(6041),
      Km = Qm(1375);

    function ym(mm) {
      let {
        cancel: xm
      } = mm;
      const Qm = null === (0, gm.c)();
      return (0, am.useEffect)((() => {
        Qm && xm()
      }), [Qm]), null
    }

    function em(mm, xm, Qm, am, Xm) {
      return (0, Ym.m)(mm("seasonPass:skipTitle"), (Xm => (0, Km.jsxs)(Km.Fragment, {
        children: [(0, Km.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Km.jsx)(cm.d, {
            reward: Qm
          })
        }), (0, Km.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Km.jsx)("b", {
            children: mm("seasonPass:skipCardTitle", {
              tier: am
            })
          }), (0, Km.jsx)("span", {
            children: mm("seasonPass:skipCardDetail", {
              reward: (0, nm.n)(Qm, mm, xm)
            })
          })]
        }), (0, Km.jsx)(ym, {
          cancel: Xm
        })]
      })), Xm, "seasonPassSkip")
    }
    async function Fm(mm, xm) {
      const Qm = await gm.b.skipToTier(mm, xm);
      return Om.premiumCurrencyWalletStore.refresh(), null === Qm && (0, Xm.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${mm}:${xm}`
      }), Qm
    }
  },
  39441: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      f: () => nm
    });
    var am = Qm(2695),
      Xm = Qm(1994);
    const Om = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, xm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [am, Xm] of xm) this.pending.set(am, Xm);
        if (null !== this.timer) return;
        const Qm = this.lastSentAt + 1100 - Date.now();
        Qm <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qm), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const xm = Array.from(this.pending, (mm => {
          let [xm, Qm] = mm;
          return {
            CQ: xm,
            RQ: Qm
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Qm = ++this.sends;
        for (const {
            CQ: Xm
          }
          of xm) this.latestSend.set(Xm, Qm);
        const am = mm => {
            for (const {
                CQ: am
              }
              of xm) this.latestSend.get(am) === Qm && (mm ? this.unsaved.delete(am) : this.unsaved.set(am, Qm))
          },
          Om = this.heldWaiters;
        this.heldWaiters = [];
        const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
          gm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([gm, nm]).then((mm => {
          let [xm, Qm] = mm;
          return this.sendsInFlight--, xm && Qm
        })), this.inFlight.then((mm => {
          for (const xm of Om) xm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((xm => xm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function nm() {
      const mm = Om.sendCount;
      return {
        whenSaved: async () => {
          const xm = await Om.whenSaved();
          return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
        }
      }
    }

    function gm(mm, xm) {
      for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
      if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
      else
        for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
          CQ: Qm,
          RQ: Xm
        })
    }
  },
  39737: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      f: () => nm,
      g: () => ym,
      h: () => cm,
      l: () => Ym
    });
    var am = Qm(135);
    const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Om = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function nm(mm) {
      var xm;
      return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
        translationKey: ""
      }
    }
    const gm = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function Ym(mm) {
      return Xm.includes(mm)
    }

    function cm(mm) {
      var xm;
      return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
    }

    function Km(mm) {
      const xm = Math.sin(mm / 80),
        Qm = mm => {
          if (mm <= 0) return 0;
          if (mm > 1) return 1;
          let xm = 0;
          const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let am = 0; am < Qm.length; am++) {
            xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
          }
          return 72 * xm
        },
        am = .3 - .78 * xm,
        Xm = .5 - .78 * xm,
        Om = .6 - .7 * xm,
        nm = .8 - .6 * xm;
      let gm = Qm(am),
        Ym = Qm(Xm) - gm,
        cm = Qm(Om) - Ym - gm,
        Km = Qm(nm) - cm - Ym - gm;
      am < .041 && (Ym /= 1 - gm, cm /= 1 - gm, Km /= 1 - gm, gm = 0), Xm < .041 && (gm /= 1 - Ym, cm /= 1 - Ym, Km /= 1 - Ym, Ym = 0), Om < .041 && (gm /= 1 - cm, Ym /= 1 - cm, Km /= 1 - cm, cm = 0), nm < .041 && (gm /= 1 - Km, Ym /= 1 - Km, cm /= 1 - Km, Km = 0);
      return {
        commonProb: gm,
        uncommonProb: Ym,
        rareProb: cm,
        epicProb: Km,
        legendaryProb: 1 - (Km + cm + Ym + gm)
      }
    }

    function ym(mm) {
      const {
        commonProb: xm,
        uncommonProb: Qm,
        rareProb: am,
        epicProb: Xm,
        legendaryProb: Om
      } = Km(mm);
      return [{
        item: "Tier 1",
        weight: xm
      }, {
        item: "Tier 2",
        weight: Qm
      }, {
        item: "Tier 3",
        weight: am
      }, {
        item: "Tier 4",
        weight: Xm
      }, {
        item: "Tier 5",
        weight: Om
      }]
    }

    function em(mm, xm) {
      const {
        min: Qm,
        max: Xm
      } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
      return {
        ...Km(Om),
        level: Om
      }
    }
  },
  39939: () => {},
  39941: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);