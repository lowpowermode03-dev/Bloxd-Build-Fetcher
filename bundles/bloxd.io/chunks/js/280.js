export const id = 280;
export const ids = [280];
export const modules = {
  40062: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Iw,
      h: () => Nw,
      k: () => Vw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(2194),
      vw = xw(435),
      Ow = xw(4898),
      Ww = xw(1567),
      Sw = xw(2911),
      Cw = xw(2053),
      Hw = xw(3016),
      bw = xw(4065),
      mw = xw(4129),
      Dw = xw(5433),
      Yw = xw(4803),
      tw = xw(5644),
      Mw = xw(6051),
      nw = xw(1446);

    function Vw(ww, dw) {
      (0, Sw.usePurchasesAllowed)(), (0, tw.i)();
      const xw = dw && (0, ow.g)(vw.g.id, Date.now());
      return (0, Yw.g)() && (!ww || xw)
    }

    function Iw(ww) {
      let {
        waitingCount: dw,
        hasHyperRank: xw,
        accruing: sw
      } = ww;
      const {
        t: Sw
      } = (0, Ww.I)(), bw = Vw(xw, sw), Yw = sw && (0, ow.g)(vw.g.id, Date.now()), tw = (0, Mw.i)(bw && Yw);
      if (!bw) return null;
      const Iw = () => {
          (0, Dw.d)({
            productId: Ow.m.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Pw = Kw()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: tw
        });
      return xw ? (0, nw.jsxs)("div", {
        className: Pw,
        children: [(0, nw.jsxs)(Cw.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Iw,
          children: [mw.e, " ", Sw("homePage:giftHyperRank")]
        }), tw && (0, nw.jsx)(Mw.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, nw.jsxs)("div", {
        className: Pw,
        children: [dw > 0 && (0, nw.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === dw ? Sw("seasonPass:hyperRewardWaiting") : Sw("seasonPass:hyperRewardsWaiting", {
            count: dw
          })
        }), (0, nw.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, nw.jsxs)(Cw.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Nw("seasonPass")
            },
            children: [(0, nw.jsx)(Hw.e, {}), " ", Sw("homePage:getHyperRank")]
          }), dw > 0 && (0, nw.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: dw
          })]
        }), Yw && (0, nw.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, nw.jsxs)(Cw.Y, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Sw("homePage:giftHyperRank"),
            onClick: Iw,
            children: [mw.e, tw ? (0, nw.jsxs)(nw.Fragment, {
              children: [(0, nw.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Sw("homePage:giftHyperRank")]
              }), (0, nw.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Sw("general:gift")]
              })]
            }) : (0, nw.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Sw("general:gift")]
            })]
          }), tw && (0, nw.jsx)(Mw.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Nw(ww) {
      (0, ow.g)(vw.g.id, Date.now()) ? (0, Dw.d)({
        productId: Ow.m.id,
        start: "me",
        source: ww
      }) : (0, bw.t)({
        mode: "self",
        source: ww,
        openItem: "superRank"
      })
    }
  },
  40050: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yd,
      e: () => Cd,
      h: () => Sd,
      l: () => Wd
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(5312),
      Ow = xw(3805),
      Ww = xw(448);
    var Sw = xw(1567),
      Cw = xw(1897),
      Hw = xw(5863),
      bw = xw(5282),
      mw = xw(5275),
      Dw = xw(5902),
      Yw = xw(1943),
      tw = xw(1685),
      Mw = xw(3793),
      nw = xw(5664),
      Vw = xw(1473),
      Iw = xw(5668),
      Nw = xw(3016);
    const Pw = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var yw = xw(39874);
    const Ew = 10,
      fw = 20,
      Jw = 45,
      pw = 60,
      Tw = 80,
      Uw = {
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
          enchantAtLevel: Ew
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: Ew
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: Ew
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
          enchantAtLevel: fw
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: fw
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: fw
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
          enchantAtLevel: Jw
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: Jw
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: Jw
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
          enchantAtLevel: pw
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: pw
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: pw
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
          enchantAtLevel: Tw
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Tw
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
          enchantAtLevel: Tw
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: Tw
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: Tw
        }]
      };

    function iw(ww) {
      const dw = Uw[ww];
      return dw.map((ww => ({
        loot: ww,
        probability: 1 / dw.length
      })))
    }
    var aw = xw(5681),
      Aw = xw(1619),
      jw = xw(7812),
      hw = xw(3179),
      qw = xw(1446);
    const uw = new Intl.NumberFormat(Aw.e.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function rw(ww) {
      return ww > 0 && ww < .001 ? `<${uw.format(.001)}` : uw.format(ww)
    }

    function lw(ww) {
      let {
        open: dw,
        onToggle: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, qw.jsx)(hw.b, {
        className: "ItemOddsToggle",
        onClick: xw,
        children: sw(dw ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const kw = (0, sw.memo)((function(ww) {
      let {
        note: dw,
        groups: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = (0, jw.b)();
      return (0, qw.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": sw("itemOdds:title"),
        tabIndex: 0,
        children: [(0, qw.jsx)("p", {
          className: "ItemOddsNote",
          children: dw
        }), (Kw ? xw : xw.slice(0, 1)).map((ww => (0, qw.jsxs)("section", {
          children: [(0, qw.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, qw.jsx)(aw.d, {
              tier: ww.rarity
            })
          }), void 0 !== ww.note && (0, qw.jsx)("p", {
            className: "ItemOddsNote",
            children: ww.note
          }), (0, qw.jsx)("ul", {
            className: "ItemOddsItems",
            children: ww.items.map(((ww, dw) => {
              let {
                name: xw,
                probability: sw
              } = ww;
              return (0, qw.jsxs)("li", {
                children: [(0, qw.jsx)("span", {
                  children: xw
                }), (0, qw.jsx)("span", {
                  className: "ItemOddsChance",
                  children: rw(sw)
                })]
              }, dw)
            }))
          })]
        }, ww.rarity)))]
      })
    }));

    function Qw(ww) {
      let {
        tickets: dw,
        oddsOpen: xw,
        onToggleOdds: sw
      } = ww;
      return (0, qw.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, qw.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: dw.map((ww => {
            let [dw, xw] = ww;
            return (0, qw.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [xw, " ", (0, qw.jsx)(aw.d, {
                tier: dw
              })]
            }, dw)
          }))
        }), (0, qw.jsx)(lw, {
          open: xw,
          onToggle: sw
        })]
      })
    }

    function Rw(ww) {
      let {
        tickets: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), Kw = (0, sw.useMemo)((() => dw.map((ww => {
        let [dw] = ww;
        const sw = function(ww) {
          const {
            enchantAtLevel: dw
          } = Uw[ww].find((ww => void 0 !== ww.enchantAtLevel));
          return (0, yw.g)(dw).flatMap((ww => {
            let {
              item: dw,
              weight: xw
            } = ww;
            return xw > 0 ? [{
              levels: Pw[dw],
              probability: xw
            }] : []
          }))
        }(dw).map((ww => {
          let {
            levels: dw,
            probability: xw
          } = ww;
          return `${dw}\xa0(${rw(xw)})`
        }));
        return {
          rarity: dw,
          note: xw("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: sw.join(", ")
          }),
          items: iw(dw).map((ww => {
            let {
              loot: {
                item: dw,
                amount: sw,
                enchantAtLevel: Kw
              },
              probability: ow
            } = ww;
            const vw = void 0 === Kw ? dw : xw("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: dw
            });
            return {
              name: 1 === sw ? vw : xw("seasonPassCurrencies:smpLotteryItemAmount", {
                item: vw,
                amount: sw
              }),
              probability: ow
            }
          }))
        }
      }))), [dw, xw]);
      return (0, qw.jsx)(kw, {
        note: xw("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: Kw
      })
    }
    var zw = xw(5894),
      ew = xw(2911),
      Gw = xw(2337),
      Fw = xw(4943),
      Zw = xw(2053),
      Xw = xw(7288),
      Bw = xw(39586),
      Lw = xw(5330),
      gw = xw(4781);

    function wd(ww) {
      let {
        reward: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        userContext: sw
      } = (0, Vw.b)(), Kw = (0, gw.e)(), ow = sw.getOwnedCosmeticPacks(), vw = (0, Hw.t)(dw);
      if ("cosmetic" !== dw.kind || null === dw.pack || !ow.includes(dw.pack) || null === vw) return null;
      const Ow = function(ww, dw, xw) {
        if (0 === Object.keys(xw.cosmetics).length) return null === xw.emote ? null : (0, Lw.v)(ww).includes(xw.emote) ? [] : [
          ["emote", (0, Lw.k)(ww, xw.emote)]
        ];
        return (0, Lw.t)(ww, xw.cosmetics, dw)
      }(sw, ow, vw);
      if (null === Ow) return null;
      const Ww = 0 === Ow.length;
      return (0, qw.jsxs)(Zw.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Ww,
        onClick: () => {
          (0, Bw.e)(sw, Ow), Kw()
        },
        children: [Ww && (0, qw.jsx)(Yw.b, {
          name: "check"
        }), xw(Ww ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var dd = xw(40059),
      xd = xw(40062),
      sd = xw(5897);

    function Kd(ww) {
      let {
        reward: dw,
        rewardKey: xw,
        tileState: Kw,
        claiming: ow,
        hasHyperRank: vw,
        skipPrice: Ow,
        confirmedSkipPrice: Ww,
        boostChoice: Cw,
        onClaim: Hw,
        closePreview: bw,
        reopenPreview: mw
      } = ww;
      const {
        t: Dw,
        selectedLanguage: tw
      } = (0, Sw.I)(), Mw = (0, ew.usePurchasesAllowed)(), [nw, Vw] = (0, sw.useState)(!1), [Iw, Pw] = (0, sw.useState)(null), yw = (0, sw.useRef)(!1), Ew = (0, sw.useRef)(!0), fw = (0, sw.useRef)(xw);
      fw.current = xw;
      const {
        tier: Jw
      } = xw, pw = (0, sd.d)(dw);
      (0, sw.useEffect)((() => (Ew.current = !0, () => {
        Ew.current = !1
      })), []), (0, sw.useEffect)((() => {
        null === Ww || yw.current || (yw.current = !0, Vw(!0), (0, dd.i)(Jw, Ww).then((ww => {
          Ew.current ? (Vw(!1), Pw(ww)) : null !== ww && Gw.f.showMessage({
            translationKey: ww
          })
        })))
      }), [Ww, Jw]);
      return (0, qw.jsxs)(qw.Fragment, {
        children: [(0, qw.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Kw && (0, qw.jsx)(wd, {
            reward: dw
          }), "claimable" === Kw && (0, qw.jsx)(Zw.m, {
            loading: ow,
            padDefaultFocus: !0,
            onClick: () => {
              Hw(Cw ? "use" : void 0)
            },
            children: Dw(Cw ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Ow || nw) && (0, qw.jsx)(Zw.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: nw,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Ow && (async ww => {
                bw();
                const xw = await (0, dd.e)(Dw, tw.code, dw, Jw, ww);
                mw(xw ? ww : null)
              })(Ow)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Jw}:${Ow}`
            },
            children: (0, qw.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Dw("seasonPass:skipToTier", {
                tier: Jw
              }), (0, qw.jsx)("span", {
                children: "\xb7"
              }), (0, qw.jsx)(Fw.i, {
                amount: null !== Ow && void 0 !== Ow ? Ow : Ww
              })]
            })
          }), !vw && Mw && (0, qw.jsxs)(Zw.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              bw(), (0, xd.h)(`seasonPassLocked:${pw}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: pw
            },
            children: [(0, qw.jsx)(Nw.e, {}), " ", Dw("homePage:getHyperRank")]
          })]
        }), "claimable" === Kw && Cw && (0, qw.jsxs)(hw.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: ow,
          onClick: () => {
            const ww = xw;
            Hw("save").then((dw => {
              const xw = fw.current;
              dw && Ew.current && xw.tier === ww.tier && xw.track === ww.track && bw()
            }))
          },
          children: [(0, qw.jsx)(Xw.e, {}), Dw("seasonPass:saveForLater")]
        }), null !== Iw && (0, qw.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, qw.jsx)(Yw.b, {
            name: "triangle-exclamation"
          }), " ", Dw(Iw)]
        })]
      })
    }
    var od = xw(5318),
      vd = xw(5617);
    let Od = null;

    function Wd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Sd((0, qw.jsx)(bd, {
        reward: ww,
        rewardKey: dw,
        confirmedSkipPrice: xw
      }))
    }

    function Sd(ww) {
      const dw = Cw.NotificationProvider.showCustomPopup({
        body: ww
      });
      Od = dw, dw.getResult().finally((() => {
        Od === dw && (Od = null)
      }))
    }

    function Cd() {
      var ww;
      null === (ww = Od) || void 0 === ww || ww.tearDownNotification()
    }
    const Hd = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function bd(ww) {
      var dw;
      let {
        reward: xw,
        rewardKey: Kw,
        confirmedSkipPrice: Ow
      } = ww;
      const {
        t: Ww,
        selectedLanguage: Cw
      } = (0, Sw.I)(), {
        userContext: Mw
      } = (0, Vw.b)(), Iw = (0, mw.m)("listen"), Pw = "loaded" === Iw.status ? Iw.view : null, yw = (0, Hw.y)(xw), Ew = (0, sw.useMemo)((() => null === yw ? (0, Hw.t)(xw) : null), [xw, yw]), {
        tier: fw,
        track: Jw
      } = Kw, pw = null !== Pw && fw === Pw.config.tierCount, Tw = null !== (dw = null === Pw || void 0 === Pw ? void 0 : Pw.tileState(Kw)) && void 0 !== dw ? dw : null, Uw = (0, Dw.g)((0, Hw.q)(xw)), iw = (0, od.F)(), aw = (0, sw.useMemo)((() => (0, Hw.s)(xw)), [xw]), [Aw, jw] = (0, sw.useState)(!1), hw = Aw ? aw : null, uw = "superGemBonus" === xw.kind && "claimed" === Tw ? xw.bundleSku : null, {
        bonuses: rw,
        loading: lw
      } = (0, vd.b)(null !== uw), kw = null === uw ? void 0 : rw.get(uw), ew = (null === kw || void 0 === kw ? void 0 : kw.track) === Jw ? "held" : Tw;
      return (0, qw.jsxs)("div", {
        className: ow()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Jw}`, {
          SeasonPassRewardPreviewFinal: pw,
          SeasonPassRewardPreviewLottery: null !== aw
        }),
        children: [(0, qw.jsx)(tw.d, {
          children: (0, Hw.m)(xw, Ww, Cw.code)
        }), (0, qw.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, qw.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Ww("seasonPass:previewTier", {
              tier: fw
            })
          }), (0, qw.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Jw ? (0, qw.jsx)(Nw.e, {}) : (0, qw.jsx)(Yw.b, {
              name: "star"
            }), Ww("hyper" === Jw ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), pw && (0, qw.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Ww("seasonPass:finalReward")
          })]
        }), (0, qw.jsxs)("div", {
          className: ow()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Uw.src
          }),
          style: null !== Uw.src ? {
            "--previewGameArt": `url("${Uw.src}")`
          } : void 0,
          children: [null !== yw && (0, qw.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, qw.jsx)(nw.b, {
              profileEffect: yw,
              name: Mw.getPlayerName(),
              cosmetics: Mw.getPlayerCosmetics()
            })
          }), null !== Ew && (0, qw.jsx)(Yd, {
            outfit: Ew
          }), null !== hw && (0, qw.jsx)(Rw, {
            tickets: hw
          }), null === yw && null === Ew && null === hw && (0, qw.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, qw.jsx)(zw.e, {
              reward: xw
            })
          })]
        }), null !== aw && (0, qw.jsx)(Qw, {
          tickets: aw,
          oddsOpen: Aw,
          onToggleOdds: () => {
            jw(!Aw)
          }
        }), null !== Pw && null !== Tw && "empty" !== Tw && (0, qw.jsxs)(qw.Fragment, {
          children: [!lw && null !== ew && "empty" !== ew && (0, qw.jsxs)("div", {
            className: ow()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${ew}`),
            children: [(0, qw.jsx)(Yw.b, {
              name: Hd[ew]
            }), md(Ww, Pw, Kw, ew, xw)]
          }), (0, qw.jsx)(Kd, {
            reward: xw,
            rewardKey: Kw,
            tileState: Tw,
            claiming: "loaded" === Iw.status && Iw.claimingKeys.has((0, bw.v)(Kw)),
            hasHyperRank: Pw.state.hasHyperRank,
            skipPrice: (0, bw.s)(Pw) && ("free" === Jw || Pw.state.hasHyperRank) ? (0, vw.j)(Pw.config, Pw.state.xp, fw) : null,
            confirmedSkipPrice: Ow,
            boostChoice: (0, bw.u)(xw, Pw, iw),
            onClaim: ww => mw.d.claim(Kw, ww),
            closePreview: Cd,
            reopenPreview: ww => {
              Wd(xw, Kw, ww)
            }
          })]
        })]
      })
    }

    function md(ww, dw, xw, sw, Kw) {
      let {
        tier: ow,
        track: vw
      } = xw;
      const Ow = "hyper" === vw && !dw.state.hasHyperRank;
      switch (sw) {
        case "held":
          return "superGemBonus" === Kw.kind ? ww("superGemBonuses:previewHeld", {
            bonus: Kw.bonusGems.toLocaleString()
          }) : ww("seasonPass:claimed");
        case "claimed":
          return ww("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Kw.kind ? ww("superGemBonuses:previewClaimable") : ww("seasonPass:previewClaimable");
        case "needsHyper":
          return ww("seasonPass:previewNeedsHyper");
        default:
          return (0, bw.s)(dw) ? ww(Ow ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: ow
          }) : ww("seasonPass:seasonOver")
      }
    }

    function Dd(ww) {
      return void 0 !== ww && !((dw = ww).endsWith("_none") || dw === Ww.e);
      var dw
    }

    function Yd(ww) {
      let {
        outfit: dw,
        fallback: xw
      } = ww;
      const {
        userContext: Kw
      } = (0, Vw.b)(), ow = (0, sw.useRef)(null), {
        previewEmote: vw,
        playEmote: Ww
      } = (0, Iw.h)(), [Sw, Cw] = (0, sw.useState)(!1), Hw = dw.emote, bw = Dd(dw.cosmetics.cape) || Dd(dw.cosmetics.back) ? Ow.c.showcase.yaw : null;
      return Sw && void 0 !== xw ? xw : (0, qw.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, qw.jsx)(Mw.e, {
          ref: ow,
          framing: "showcase",
          forcedCosmetics: dw.cosmetics,
          turntableFromYaw: bw,
          nS: vw.id,
          emotePlaySeq: vw.seq,
          onReady: () => {
            var ww, dw;
            null === (ww = ow.current) || void 0 === ww || ww.resetCamera(), null === (dw = ow.current) || void 0 === dw || dw.setAllCosmetics(Kw.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== Hw && Ww(Hw)
          },
          onSetupFailed: () => {
            Cw(!0)
          }
        })
      })
    }
  },
  40059: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      i: () => mw
    });
    xw(6055);
    var sw = xw(66),
      Kw = xw(2073),
      ow = xw(5410),
      vw = xw(5863),
      Ow = xw(5275),
      Ww = xw(5468),
      Sw = xw(5894),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        cancel: dw
      } = ww;
      const xw = null === (0, Ow.f)();
      return (0, sw.useEffect)((() => {
        xw && dw()
      }), [xw]), null
    }

    function bw(ww, dw, xw, sw, Kw) {
      return (0, Ww.k)(ww("seasonPass:skipTitle"), (Kw => (0, Cw.jsxs)(Cw.Fragment, {
        children: [(0, Cw.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Cw.jsx)(Sw.e, {
            reward: xw
          })
        }), (0, Cw.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Cw.jsx)("b", {
            children: ww("seasonPass:skipCardTitle", {
              tier: sw
            })
          }), (0, Cw.jsx)("span", {
            children: ww("seasonPass:skipCardDetail", {
              reward: (0, vw.m)(xw, ww, dw)
            })
          })]
        }), (0, Cw.jsx)(Hw, {
          cancel: Kw
        })]
      })), Kw, "seasonPassSkip")
    }
    async function mw(ww, dw) {
      const xw = await Ow.d.skipToTier(ww, dw);
      return ow.premiumCurrencyWalletStore.refresh(), null === xw && (0, Kw.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ww}:${dw}`
      }), xw
    }
  },
  39586: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => vw
    });
    var sw = xw(2826),
      Kw = xw(2100);
    const ow = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(ww, dw) {
        ww !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ww;
        for (const [sw, Kw] of dw) this.pending.set(sw, Kw);
        if (null !== this.timer) return;
        const xw = this.lastSentAt + 1100 - Date.now();
        xw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const dw = Array.from(this.pending, (ww => {
          let [dw, xw] = ww;
          return {
            nK: dw,
            VK: xw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const xw = ++this.sends;
        for (const {
            nK: Kw
          }
          of dw) this.latestSend.set(Kw, xw);
        const sw = ww => {
            for (const {
                nK: sw
              }
              of dw) this.latestSend.get(sw) === xw && (ww ? this.unsaved.delete(sw) : this.unsaved.set(sw, xw))
          },
          ow = this.heldWaiters;
        this.heldWaiters = [];
        const vw = Kw.d.updateCosmetics(ww, dw).then((() => (sw(!0), !0)), (ww => (console.error("Failed to update cosmetics", ww), sw(!1), !1))),
          Ow = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Ow, vw]).then((ww => {
          let [dw, xw] = ww;
          return this.sendsInFlight--, dw && xw
        })), this.inFlight.then((ww => {
          for (const dw of ow) dw(ww)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(ww) {
        return [...this.unsaved.values()].some((dw => dw > ww))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function vw() {
      const ww = ow.sendCount;
      return {
        whenSaved: async () => {
          const dw = await ow.whenSaved();
          return ow.failedSince(ww) ? "failed" : dw ? "saved" : "unsaved"
        }
      }
    }

    function Ow(ww, dw) {
      for (const [xw, sw] of dw) ww.setPlayerCosmetics(xw, sw);
      if (null === sw.gameBridge.latest("connectedGame").websocketUrl) ow.save(ww, dw);
      else
        for (const [xw, Kw] of dw) sw.gameBridge.send("updateMyCosmetic", {
          nK: xw,
          VK: Kw
        })
    }
  },
  39874: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw,
      d: () => vw,
      g: () => Hw,
      j: () => Sw,
      l: () => Ww
    });
    var sw = xw(161);
    const Kw = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      ow = {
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

    function vw(ww) {
      var dw;
      return null !== (dw = ow[ww]) && void 0 !== dw ? dw : {
        translationKey: ""
      }
    }
    const Ow = {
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

    function Ww(ww) {
      return Kw.includes(ww)
    }

    function Sw(ww) {
      var dw;
      return !0 === (null === ww || void 0 === ww || null === (dw = ww.customAttributes) || void 0 === dw ? void 0 : dw.cannotEnchant)
    }

    function Cw(ww) {
      const dw = Math.sin(ww / 80),
        xw = ww => {
          if (ww <= 0) return 0;
          if (ww > 1) return 1;
          let dw = 0;
          const xw = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let sw = 0; sw < xw.length; sw++) {
            dw += (sw % 2 === 0 ? 1 : -1) * xw[sw] * Math.pow(ww, 2 + sw) / (2 + sw)
          }
          return 72 * dw
        },
        sw = .3 - .78 * dw,
        Kw = .5 - .78 * dw,
        ow = .6 - .7 * dw,
        vw = .8 - .6 * dw;
      let Ow = xw(sw),
        Ww = xw(Kw) - Ow,
        Sw = xw(ow) - Ww - Ow,
        Cw = xw(vw) - Sw - Ww - Ow;
      sw < .041 && (Ww /= 1 - Ow, Sw /= 1 - Ow, Cw /= 1 - Ow, Ow = 0), Kw < .041 && (Ow /= 1 - Ww, Sw /= 1 - Ww, Cw /= 1 - Ww, Ww = 0), ow < .041 && (Ow /= 1 - Sw, Ww /= 1 - Sw, Cw /= 1 - Sw, Sw = 0), vw < .041 && (Ow /= 1 - Cw, Ww /= 1 - Cw, Sw /= 1 - Cw, Cw = 0);
      return {
        commonProb: Ow,
        uncommonProb: Ww,
        rareProb: Sw,
        epicProb: Cw,
        legendaryProb: 1 - (Cw + Sw + Ww + Ow)
      }
    }

    function Hw(ww) {
      const {
        commonProb: dw,
        uncommonProb: xw,
        rareProb: sw,
        epicProb: Kw,
        legendaryProb: ow
      } = Cw(ww);
      return [{
        item: "Tier 1",
        weight: dw
      }, {
        item: "Tier 2",
        weight: xw
      }, {
        item: "Tier 3",
        weight: sw
      }, {
        item: "Tier 4",
        weight: Kw
      }, {
        item: "Tier 5",
        weight: ow
      }]
    }

    function bw(ww, dw) {
      const {
        min: xw,
        max: Kw
      } = Ow[ww][dw], ow = sw.d.sampleUniformIntDistribution(xw, Kw, "includeMax");
      return {
        ...Cw(ow),
        level: ow
      }
    }
  },
  40077: () => {},
  40084: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);