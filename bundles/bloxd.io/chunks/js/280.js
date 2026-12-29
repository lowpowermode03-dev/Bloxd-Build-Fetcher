export const id = 280;
export const ids = [280];
export const modules = {
  39954: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => wh,
      d: () => lh,
      h: () => mh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(2030),
      Oh = Bh(379),
      vh = Bh(4767),
      Zh = Bh(1467),
      Rh = Bh(2748),
      nh = Bh(1924),
      oh = Bh(2828),
      Wh = Bh(3920),
      Th = Bh(3991),
      Hh = Bh(5334),
      th = Bh(4659),
      fh = Bh(5537),
      Xh = Bh(5944),
      Kh = Bh(1364);

    function mh(hh, bh) {
      (0, Rh.usePurchasesAllowed)(), (0, fh.h)();
      const Bh = bh && (0, kh.g)(Oh.g.id, Date.now());
      return (0, th.j)() && (!hh || Bh)
    }

    function wh(hh) {
      let {
        waitingCount: bh,
        hasHyperRank: Bh,
        accruing: xh
      } = hh;
      const {
        t: Rh
      } = (0, Zh.D)(), Wh = mh(Bh, xh), th = xh && (0, kh.g)(Oh.g.id, Date.now()), fh = (0, Xh.h)(Wh && th);
      if (!Wh) return null;
      const wh = () => {
          (0, Hh.b)({
            productId: vh.i.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Ch = Vh()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: fh
        });
      return Bh ? (0, Kh.jsxs)("div", {
        className: Ch,
        children: [(0, Kh.jsxs)(nh.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: wh,
          children: [Th.e, " ", Rh("homePage:giftHyperRank")]
        }), fh && (0, Kh.jsx)(Xh.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Kh.jsxs)("div", {
        className: Ch,
        children: [bh > 0 && (0, Kh.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === bh ? Rh("seasonPass:hyperRewardWaiting") : Rh("seasonPass:hyperRewardsWaiting", {
            count: bh
          })
        }), (0, Kh.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Kh.jsxs)(nh.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              lh("seasonPass")
            },
            children: [(0, Kh.jsx)(oh.e, {}), " ", Rh("homePage:getHyperRank")]
          }), bh > 0 && (0, Kh.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: bh
          })]
        }), th && (0, Kh.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Kh.jsxs)(nh._, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Rh("homePage:giftHyperRank"),
            onClick: wh,
            children: [Th.e, fh ? (0, Kh.jsxs)(Kh.Fragment, {
              children: [(0, Kh.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Rh("homePage:giftHyperRank")]
              }), (0, Kh.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Rh("general:gift")]
              })]
            }) : (0, Kh.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Rh("general:gift")]
            })]
          }), fh && (0, Kh.jsx)(Xh.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function lh(hh) {
      (0, kh.g)(Oh.g.id, Date.now()) ? (0, Hh.b)({
        productId: vh.i.id,
        start: "me",
        source: hh
      }) : (0, Wh.s)({
        mode: "self",
        source: hh,
        openItem: "superRank"
      })
    }
  },
  39940: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Hb,
      f: () => Rb,
      i: () => Zb,
      l: () => vb
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(5205),
      vh = Bh(3675),
      Zh = Bh(391);
    var Rh = Bh(1467),
      nh = Bh(1804),
      oh = Bh(5760),
      Wh = Bh(5167),
      Th = Bh(5160),
      Hh = Bh(5793),
      th = Bh(1835),
      fh = Bh(1569),
      Xh = Bh(3662),
      Kh = Bh(5551),
      mh = Bh(1388),
      wh = Bh(5559),
      lh = Bh(2828);
    const Ch = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var ih = Bh(39766);
    const Yh = 10,
      Qh = 20,
      Lh = 45,
      ph = 60,
      dh = 80,
      Ih = {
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
          enchantAtLevel: Yh
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: Yh
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: Yh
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
          enchantAtLevel: Qh
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: Qh
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: Qh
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
          enchantAtLevel: Lh
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: Lh
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: Lh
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
          enchantAtLevel: ph
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: ph
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: ph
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
          enchantAtLevel: dh
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: dh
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
          enchantAtLevel: dh
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: dh
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: dh
        }]
      };

    function Jh(hh) {
      const bh = Ih[hh];
      return bh.map((hh => ({
        loot: hh,
        probability: 1 / bh.length
      })))
    }
    var Sh = Bh(5575),
      ah = Bh(1514),
      Nh = Bh(7666),
      gh = Bh(2989),
      Fh = Bh(1364);
    const sh = new Intl.NumberFormat(ah.b.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function qh(hh) {
      return hh > 0 && hh < .001 ? `<${sh.format(.001)}` : sh.format(hh)
    }

    function zh(hh) {
      let {
        open: bh,
        onToggle: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Fh.jsx)(gh.b, {
        className: "ItemOddsToggle",
        onClick: Bh,
        children: xh(bh ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const ch = (0, xh.memo)((function(hh) {
      let {
        note: bh,
        groups: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = (0, Nh.b)();
      return (0, Fh.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": xh("itemOdds:title"),
        tabIndex: 0,
        children: [(0, Fh.jsx)("p", {
          className: "ItemOddsNote",
          children: bh
        }), (Vh ? Bh : Bh.slice(0, 1)).map((hh => (0, Fh.jsxs)("section", {
          children: [(0, Fh.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, Fh.jsx)(Sh.b, {
              tier: hh.rarity
            })
          }), void 0 !== hh.note && (0, Fh.jsx)("p", {
            className: "ItemOddsNote",
            children: hh.note
          }), (0, Fh.jsx)("ul", {
            className: "ItemOddsItems",
            children: hh.items.map(((hh, bh) => {
              let {
                name: Bh,
                probability: xh
              } = hh;
              return (0, Fh.jsxs)("li", {
                children: [(0, Fh.jsx)("span", {
                  children: Bh
                }), (0, Fh.jsx)("span", {
                  className: "ItemOddsChance",
                  children: qh(xh)
                })]
              }, bh)
            }))
          })]
        }, hh.rarity)))]
      })
    }));

    function Dh(hh) {
      let {
        tickets: bh,
        oddsOpen: Bh,
        onToggleOdds: xh
      } = hh;
      return (0, Fh.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, Fh.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: bh.map((hh => {
            let [bh, Bh] = hh;
            return (0, Fh.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [Bh, " ", (0, Fh.jsx)(Sh.b, {
                tier: bh
              })]
            }, bh)
          }))
        }), (0, Fh.jsx)(zh, {
          open: Bh,
          onToggle: xh
        })]
      })
    }

    function jh(hh) {
      let {
        tickets: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), Vh = (0, xh.useMemo)((() => bh.map((hh => {
        let [bh] = hh;
        const xh = function(hh) {
          const {
            enchantAtLevel: bh
          } = Ih[hh].find((hh => void 0 !== hh.enchantAtLevel));
          return (0, ih.k)(bh).flatMap((hh => {
            let {
              item: bh,
              weight: Bh
            } = hh;
            return Bh > 0 ? [{
              levels: Ch[bh],
              probability: Bh
            }] : []
          }))
        }(bh).map((hh => {
          let {
            levels: bh,
            probability: Bh
          } = hh;
          return `${bh}\xa0(${qh(Bh)})`
        }));
        return {
          rarity: bh,
          note: Bh("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: xh.join(", ")
          }),
          items: Jh(bh).map((hh => {
            let {
              loot: {
                item: bh,
                amount: xh,
                enchantAtLevel: Vh
              },
              probability: kh
            } = hh;
            const Oh = void 0 === Vh ? bh : Bh("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: bh
            });
            return {
              name: 1 === xh ? Oh : Bh("seasonPassCurrencies:smpLotteryItemAmount", {
                item: Oh,
                amount: xh
              }),
              probability: kh
            }
          }))
        }
      }))), [bh, Bh]);
      return (0, Fh.jsx)(ch, {
        note: Bh("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: Vh
      })
    }
    var eh = Bh(5781),
      Gh = Bh(2748),
      yh = Bh(2150),
      Ph = Bh(4803),
      rh = Bh(1924),
      Uh = Bh(7174),
      Ah = Bh(39464),
      Mh = Bh(5219),
      Eh = Bh(4627);

    function uh(hh) {
      let {
        reward: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        userContext: xh
      } = (0, mh.e)(), Vh = (0, Eh.c)(), kh = xh.getOwnedCosmeticPacks(), Oh = (0, oh.v)(bh);
      if ("cosmetic" !== bh.kind || null === bh.pack || !kh.includes(bh.pack) || null === Oh) return null;
      const vh = function(hh, bh, Bh) {
        if (0 === Object.keys(Bh.cosmetics).length) return null === Bh.emote ? null : (0, Mh.x)(hh).includes(Bh.emote) ? [] : [
          ["emote", (0, Mh.j)(hh, Bh.emote)]
        ];
        return (0, Mh.v)(hh, Bh.cosmetics, bh)
      }(xh, kh, Oh);
      if (null === vh) return null;
      const Zh = 0 === vh.length;
      return (0, Fh.jsxs)(rh.c, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Zh,
        onClick: () => {
          (0, Ah.d)(xh, vh), Vh()
        },
        children: [Zh && (0, Fh.jsx)(th.b, {
          name: "check"
        }), Bh(Zh ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var hb = Bh(39947),
      bb = Bh(39954),
      Bb = Bh(5787);

    function xb(hh) {
      let {
        reward: bh,
        rewardKey: Bh,
        tileState: Vh,
        claiming: kh,
        hasHyperRank: Oh,
        skipPrice: vh,
        confirmedSkipPrice: Zh,
        boostChoice: nh,
        onClaim: oh,
        closePreview: Wh,
        reopenPreview: Th
      } = hh;
      const {
        t: Hh,
        selectedLanguage: fh
      } = (0, Rh.D)(), Xh = (0, Gh.usePurchasesAllowed)(), [Kh, mh] = (0, xh.useState)(!1), [wh, Ch] = (0, xh.useState)(null), ih = (0, xh.useRef)(!1), Yh = (0, xh.useRef)(!0), Qh = (0, xh.useRef)(Bh);
      Qh.current = Bh;
      const {
        tier: Lh
      } = Bh, ph = (0, Bb.d)(bh);
      (0, xh.useEffect)((() => (Yh.current = !0, () => {
        Yh.current = !1
      })), []), (0, xh.useEffect)((() => {
        null === Zh || ih.current || (ih.current = !0, mh(!0), (0, hb.e)(Lh, Zh).then((hh => {
          Yh.current ? (mh(!1), Ch(hh)) : null !== hh && yh.f.showMessage({
            translationKey: hh
          })
        })))
      }), [Zh, Lh]);
      return (0, Fh.jsxs)(Fh.Fragment, {
        children: [(0, Fh.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Vh && (0, Fh.jsx)(uh, {
            reward: bh
          }), "claimable" === Vh && (0, Fh.jsx)(rh.l, {
            loading: kh,
            padDefaultFocus: !0,
            onClick: () => {
              oh(nh ? "use" : void 0)
            },
            children: Hh(nh ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== vh || Kh) && (0, Fh.jsx)(rh.l, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Kh,
            padDefaultFocus: !0,
            onClick: () => {
              null !== vh && (async hh => {
                Wh();
                const Bh = await (0, hb.d)(Hh, fh.code, bh, Lh, hh);
                Th(Bh ? hh : null)
              })(vh)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Lh}:${vh}`
            },
            children: (0, Fh.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Hh("seasonPass:skipToTier", {
                tier: Lh
              }), (0, Fh.jsx)("span", {
                children: "\xb7"
              }), (0, Fh.jsx)(Ph.j, {
                amount: null !== vh && void 0 !== vh ? vh : Zh
              })]
            })
          }), !Oh && Xh && (0, Fh.jsxs)(rh.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Wh(), (0, bb.d)(`seasonPassLocked:${ph}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: ph
            },
            children: [(0, Fh.jsx)(lh.e, {}), " ", Hh("homePage:getHyperRank")]
          })]
        }), "claimable" === Vh && nh && (0, Fh.jsxs)(gh.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: kh,
          onClick: () => {
            const hh = Bh;
            oh("save").then((bh => {
              const Bh = Qh.current;
              bh && Yh.current && Bh.tier === hh.tier && Bh.track === hh.track && Wh()
            }))
          },
          children: [(0, Fh.jsx)(Uh.e, {}), Hh("seasonPass:saveForLater")]
        }), null !== wh && (0, Fh.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Fh.jsx)(th.b, {
            name: "triangle-exclamation"
          }), " ", Hh(wh)]
        })]
      })
    }
    var Vb = Bh(5208),
      kb = Bh(5511);
    let Ob = null;

    function vb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Zb((0, Fh.jsx)(ob, {
        reward: hh,
        rewardKey: bh,
        confirmedSkipPrice: Bh
      }))
    }

    function Zb(hh) {
      const bh = nh.NotificationProvider.showCustomPopup({
        body: hh
      });
      Ob = bh, bh.getResult().finally((() => {
        Ob === bh && (Ob = null)
      }))
    }

    function Rb() {
      var hh;
      null === (hh = Ob) || void 0 === hh || hh.tearDownNotification()
    }
    const nb = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function ob(hh) {
      var bh;
      let {
        reward: Bh,
        rewardKey: Vh,
        confirmedSkipPrice: vh
      } = hh;
      const {
        t: Zh,
        selectedLanguage: nh
      } = (0, Rh.D)(), {
        userContext: Xh
      } = (0, mh.e)(), wh = (0, Th.m)("listen"), Ch = "loaded" === wh.status ? wh.view : null, ih = (0, oh.C)(Bh), Yh = (0, xh.useMemo)((() => null === ih ? (0, oh.v)(Bh) : null), [Bh, ih]), {
        tier: Qh,
        track: Lh
      } = Vh, ph = null !== Ch && Qh === Ch.config.tierCount, dh = null !== (bh = null === Ch || void 0 === Ch ? void 0 : Ch.tileState(Vh)) && void 0 !== bh ? bh : null, Ih = (0, Hh.f)((0, oh.l)(Bh)), Jh = (0, Vb.r)(), Sh = (0, xh.useMemo)((() => (0, oh.r)(Bh)), [Bh]), [ah, Nh] = (0, xh.useState)(!1), gh = ah ? Sh : null, sh = "superGemBonus" === Bh.kind && "claimed" === dh ? Bh.bundleSku : null, {
        bonuses: qh,
        loading: zh
      } = (0, kb.d)(null !== sh), ch = null === sh ? void 0 : qh.get(sh), Gh = (null === ch || void 0 === ch ? void 0 : ch.track) === Lh ? "held" : dh;
      return (0, Fh.jsxs)("div", {
        className: kh()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Lh}`, {
          SeasonPassRewardPreviewFinal: ph,
          SeasonPassRewardPreviewLottery: null !== Sh
        }),
        children: [(0, Fh.jsx)(fh.e, {
          children: (0, oh.j)(Bh, Zh, nh.code)
        }), (0, Fh.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Fh.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Zh("seasonPass:previewTier", {
              tier: Qh
            })
          }), (0, Fh.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Lh ? (0, Fh.jsx)(lh.e, {}) : (0, Fh.jsx)(th.b, {
              name: "star"
            }), Zh("hyper" === Lh ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ph && (0, Fh.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Zh("seasonPass:finalReward")
          })]
        }), (0, Fh.jsxs)("div", {
          className: kh()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Ih.src
          }),
          style: null !== Ih.src ? {
            "--previewGameArt": `url("${Ih.src}")`
          } : void 0,
          children: [null !== ih && (0, Fh.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Fh.jsx)(Kh.c, {
              profileEffect: ih,
              name: Xh.getPlayerName(),
              cosmetics: Xh.getPlayerCosmetics()
            })
          }), null !== Yh && (0, Fh.jsx)(Hb, {
            outfit: Yh
          }), null !== gh && (0, Fh.jsx)(jh, {
            tickets: gh
          }), null === ih && null === Yh && null === gh && (0, Fh.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Fh.jsx)(eh.b, {
              reward: Bh
            })
          })]
        }), null !== Sh && (0, Fh.jsx)(Dh, {
          tickets: Sh,
          oddsOpen: ah,
          onToggleOdds: () => {
            Nh(!ah)
          }
        }), null !== Ch && null !== dh && "empty" !== dh && (0, Fh.jsxs)(Fh.Fragment, {
          children: [!zh && null !== Gh && "empty" !== Gh && (0, Fh.jsxs)("div", {
            className: kh()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Gh}`),
            children: [(0, Fh.jsx)(th.b, {
              name: nb[Gh]
            }), Wb(Zh, Ch, Vh, Gh, Bh)]
          }), (0, Fh.jsx)(xb, {
            reward: Bh,
            rewardKey: Vh,
            tileState: dh,
            claiming: "loaded" === wh.status && wh.claimingKeys.has((0, Wh.v)(Vh)),
            hasHyperRank: Ch.state.hasHyperRank,
            skipPrice: (0, Wh.s)(Ch) && ("free" === Lh || Ch.state.hasHyperRank) ? (0, Oh.f)(Ch.config, Ch.state.xp, Qh) : null,
            confirmedSkipPrice: vh,
            boostChoice: (0, Wh.t)(Bh, Ch, Jh),
            onClaim: hh => Th.c.claim(Vh, hh),
            closePreview: Rb,
            reopenPreview: hh => {
              vb(Bh, Vh, hh)
            }
          })]
        })]
      })
    }

    function Wb(hh, bh, Bh, xh, Vh) {
      let {
        tier: kh,
        track: Oh
      } = Bh;
      const vh = "hyper" === Oh && !bh.state.hasHyperRank;
      switch (xh) {
        case "held":
          return "superGemBonus" === Vh.kind ? hh("superGemBonuses:previewHeld", {
            bonus: Vh.bonusGems.toLocaleString()
          }) : hh("seasonPass:claimed");
        case "claimed":
          return hh("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Vh.kind ? hh("superGemBonuses:previewClaimable") : hh("seasonPass:previewClaimable");
        case "needsHyper":
          return hh("seasonPass:previewNeedsHyper");
        default:
          return (0, Wh.s)(bh) ? hh(vh ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: kh
          }) : hh("seasonPass:seasonOver")
      }
    }

    function Tb(hh) {
      return void 0 !== hh && !((bh = hh).endsWith("_none") || bh === Zh.c);
      var bh
    }

    function Hb(hh) {
      let {
        outfit: bh,
        fallback: Bh
      } = hh;
      const {
        userContext: Vh
      } = (0, mh.e)(), kh = (0, xh.useRef)(null), {
        previewEmote: Oh,
        playEmote: Zh
      } = (0, wh.i)(), [Rh, nh] = (0, xh.useState)(!1), oh = bh.emote, Wh = Tb(bh.cosmetics.cape) || Tb(bh.cosmetics.back) ? vh.e.showcase.yaw : null;
      return Rh && void 0 !== Bh ? Bh : (0, Fh.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Fh.jsx)(Xh.d, {
          ref: kh,
          framing: "showcase",
          forcedCosmetics: bh.cosmetics,
          turntableFromYaw: Wh,
          EZ: Oh.id,
          emotePlaySeq: Oh.seq,
          onReady: () => {
            var hh, bh;
            null === (hh = kh.current) || void 0 === hh || hh.resetCamera(), null === (bh = kh.current) || void 0 === bh || bh.setAllCosmetics(Vh.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== oh && Zh(oh)
          },
          onSetupFailed: () => {
            nh(!0)
          }
        })
      })
    }
  },
  39947: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      e: () => Th
    });
    Bh(5947);
    var xh = Bh(52),
      Vh = Bh(1950),
      kh = Bh(5300),
      Oh = Bh(5760),
      vh = Bh(5160),
      Zh = Bh(5366),
      Rh = Bh(5781),
      nh = Bh(1364);

    function oh(hh) {
      let {
        cancel: bh
      } = hh;
      const Bh = null === (0, vh.e)();
      return (0, xh.useEffect)((() => {
        Bh && bh()
      }), [Bh]), null
    }

    function Wh(hh, bh, Bh, xh, Vh) {
      return (0, Zh.k)(hh("seasonPass:skipTitle"), (Vh => (0, nh.jsxs)(nh.Fragment, {
        children: [(0, nh.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, nh.jsx)(Rh.b, {
            reward: Bh
          })
        }), (0, nh.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, nh.jsx)("b", {
            children: hh("seasonPass:skipCardTitle", {
              tier: xh
            })
          }), (0, nh.jsx)("span", {
            children: hh("seasonPass:skipCardDetail", {
              reward: (0, Oh.j)(Bh, hh, bh)
            })
          })]
        }), (0, nh.jsx)(oh, {
          cancel: Vh
        })]
      })), Vh, "seasonPassSkip")
    }
    async function Th(hh, bh) {
      const Bh = await vh.c.skipToTier(hh, bh);
      return kh.premiumCurrencyWalletStore.refresh(), null === Bh && (0, Vh.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${hh}:${bh}`
      }), Bh
    }
  },
  39464: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => Oh
    });
    var xh = Bh(2639),
      Vh = Bh(1965);
    const kh = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(hh, bh) {
        hh !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = hh;
        for (const [xh, Vh] of bh) this.pending.set(xh, Vh);
        if (null !== this.timer) return;
        const Bh = this.lastSentAt + 1100 - Date.now();
        Bh <= 0 ? this.send(hh) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Bh), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(hh) {
        const bh = Array.from(this.pending, (hh => {
          let [bh, Bh] = hh;
          return {
            RV: bh,
            nV: Bh
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Bh = ++this.sends;
        for (const {
            RV: Vh
          }
          of bh) this.latestSend.set(Vh, Bh);
        const xh = hh => {
            for (const {
                RV: xh
              }
              of bh) this.latestSend.get(xh) === Bh && (hh ? this.unsaved.delete(xh) : this.unsaved.set(xh, Bh))
          },
          kh = this.heldWaiters;
        this.heldWaiters = [];
        const Oh = Vh.c.updateCosmetics(hh, bh).then((() => (xh(!0), !0)), (hh => (console.error("Failed to update cosmetics", hh), xh(!1), !1))),
          vh = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vh, Oh]).then((hh => {
          let [bh, Bh] = hh;
          return this.sendsInFlight--, bh && Bh
        })), this.inFlight.then((hh => {
          for (const bh of kh) bh(hh)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(hh) {
        return [...this.unsaved.values()].some((bh => bh > hh))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((hh => {
          this.heldWaiters.push(hh)
        }))
      }
    };

    function Oh() {
      const hh = kh.sendCount;
      return {
        whenSaved: async () => {
          const bh = await kh.whenSaved();
          return kh.failedSince(hh) ? "failed" : bh ? "saved" : "unsaved"
        }
      }
    }

    function vh(hh, bh) {
      for (const [Bh, xh] of bh) hh.setPlayerCosmetics(Bh, xh);
      if (null === xh.gameBridge.latest("connectedGame").websocketUrl) kh.save(hh, bh);
      else
        for (const [Bh, Vh] of bh) xh.gameBridge.send("updateMyCosmetic", {
          RV: Bh,
          nV: Vh
        })
    }
  },
  39766: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      g: () => Oh,
      k: () => oh,
      m: () => Rh,
      n: () => Zh
    });
    var xh = Bh(133);
    const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      kh = {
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

    function Oh(hh) {
      var bh;
      return null !== (bh = kh[hh]) && void 0 !== bh ? bh : {
        translationKey: ""
      }
    }
    const vh = {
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

    function Zh(hh) {
      return Vh.includes(hh)
    }

    function Rh(hh) {
      var bh;
      return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
    }

    function nh(hh) {
      const bh = Math.sin(hh / 80),
        Bh = hh => {
          if (hh <= 0) return 0;
          if (hh > 1) return 1;
          let bh = 0;
          const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let xh = 0; xh < Bh.length; xh++) {
            bh += (xh % 2 === 0 ? 1 : -1) * Bh[xh] * Math.pow(hh, 2 + xh) / (2 + xh)
          }
          return 72 * bh
        },
        xh = .3 - .78 * bh,
        Vh = .5 - .78 * bh,
        kh = .6 - .7 * bh,
        Oh = .8 - .6 * bh;
      let vh = Bh(xh),
        Zh = Bh(Vh) - vh,
        Rh = Bh(kh) - Zh - vh,
        nh = Bh(Oh) - Rh - Zh - vh;
      xh < .041 && (Zh /= 1 - vh, Rh /= 1 - vh, nh /= 1 - vh, vh = 0), Vh < .041 && (vh /= 1 - Zh, Rh /= 1 - Zh, nh /= 1 - Zh, Zh = 0), kh < .041 && (vh /= 1 - Rh, Zh /= 1 - Rh, nh /= 1 - Rh, Rh = 0), Oh < .041 && (vh /= 1 - nh, Zh /= 1 - nh, Rh /= 1 - nh, nh = 0);
      return {
        commonProb: vh,
        uncommonProb: Zh,
        rareProb: Rh,
        epicProb: nh,
        legendaryProb: 1 - (nh + Rh + Zh + vh)
      }
    }

    function oh(hh) {
      const {
        commonProb: bh,
        uncommonProb: Bh,
        rareProb: xh,
        epicProb: Vh,
        legendaryProb: kh
      } = nh(hh);
      return [{
        item: "Tier 1",
        weight: bh
      }, {
        item: "Tier 2",
        weight: Bh
      }, {
        item: "Tier 3",
        weight: xh
      }, {
        item: "Tier 4",
        weight: Vh
      }, {
        item: "Tier 5",
        weight: kh
      }]
    }

    function Wh(hh, bh) {
      const {
        min: Bh,
        max: Vh
      } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
      return {
        ...nh(kh),
        level: kh
      }
    }
  },
  39968: () => {},
  39971: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);