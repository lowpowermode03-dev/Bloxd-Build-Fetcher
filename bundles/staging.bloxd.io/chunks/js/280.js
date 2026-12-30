export const id = 280;
export const ids = [280];
export const modules = {
  39986: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => YK,
      h: () => qK,
      k: () => uK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(2086),
      XK = iK(400),
      VK = iK(4894),
      rK = iK(1496),
      QK = iK(2836),
      WK = iK(1974),
      UK = iK(2938),
      vK = iK(4029),
      sK = iK(4088),
      jK = iK(5499),
      tK = iK(4794),
      RK = iK(5721),
      cK = iK(6094),
      PK = iK(1368);

    function uK(KK, wK) {
      (0, QK.usePurchasesAllowed)(), (0, RK.h)();
      const iK = wK && (0, AK.f)(XK.f.id, Date.now());
      return (0, tK.m)() && (!KK || iK)
    }

    function YK(KK) {
      let {
        waitingCount: wK,
        hasHyperRank: iK,
        accruing: pK
      } = KK;
      const {
        t: QK
      } = (0, rK.C)(), vK = uK(iK, pK), tK = pK && (0, AK.f)(XK.f.id, Date.now()), RK = (0, cK.f)(vK && tK);
      if (!vK) return null;
      const YK = () => {
          (0, jK.e)({
            productId: VK.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        gK = aK()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: RK
        });
      return iK ? (0, PK.jsxs)("div", {
        className: gK,
        children: [(0, PK.jsxs)(WK.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: YK,
          children: [sK.e, " ", QK("homePage:giftHyperRank")]
        }), RK && (0, PK.jsx)(cK.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, PK.jsxs)("div", {
        className: gK,
        children: [wK > 0 && (0, PK.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === wK ? QK("seasonPass:hyperRewardWaiting") : QK("seasonPass:hyperRewardsWaiting", {
            count: wK
          })
        }), (0, PK.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, PK.jsxs)(WK.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              qK("seasonPass")
            },
            children: [(0, PK.jsx)(UK.c, {}), " ", QK("homePage:getHyperRank")]
          }), wK > 0 && (0, PK.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: wK
          })]
        }), tK && (0, PK.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, PK.jsxs)(WK._, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: QK("homePage:giftHyperRank"),
            onClick: YK,
            children: [sK.e, RK ? (0, PK.jsxs)(PK.Fragment, {
              children: [(0, PK.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", QK("homePage:giftHyperRank")]
              }), (0, PK.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", QK("general:gift")]
              })]
            }) : (0, PK.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", QK("general:gift")]
            })]
          }), RK && (0, PK.jsx)(cK.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function qK(KK) {
      (0, AK.f)(XK.f.id, Date.now()) ? (0, jK.e)({
        productId: VK.k.id,
        start: "me",
        source: KK
      }) : (0, vK.r)({
        mode: "self",
        source: KK,
        openItem: "superRank"
      })
    }
  },
  39974: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => jw,
      e: () => Qw,
      i: () => rw,
      m: () => Vw
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(5356),
      VK = iK(3794),
      rK = iK(407);
    var QK = iK(1496),
      WK = iK(1854),
      UK = iK(5921),
      vK = iK(5315),
      sK = iK(5309),
      jK = iK(5956),
      tK = iK(1884),
      RK = iK(1606),
      cK = iK(3778),
      PK = iK(5737),
      uK = iK(1397),
      YK = iK(5744),
      qK = iK(2938);
    const gK = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var IK = iK(39802);
    const LK = 10,
      HK = 20,
      hK = 45,
      NK = 60,
      bK = 80,
      CK = {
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
          enchantAtLevel: LK
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: LK
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: LK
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
          enchantAtLevel: HK
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: HK
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: HK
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
          enchantAtLevel: hK
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: hK
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: hK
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
          enchantAtLevel: NK
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: NK
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: NK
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
          enchantAtLevel: bK
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: bK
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
          enchantAtLevel: bK
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: bK
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: bK
        }]
      };

    function DK(KK) {
      const wK = CK[KK];
      return wK.map((KK => ({
        loot: KK,
        probability: 1 / wK.length
      })))
    }
    var JK = iK(5755),
      MK = iK(1538),
      OK = iK(7892),
      dK = iK(3135),
      fK = iK(1368);
    const eK = new Intl.NumberFormat(MK.c.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function oK(KK) {
      return KK > 0 && KK < .001 ? `<${eK.format(.001)}` : eK.format(KK)
    }

    function FK(KK) {
      let {
        open: wK,
        onToggle: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, fK.jsx)(dK.c, {
        className: "ItemOddsToggle",
        onClick: iK,
        children: pK(wK ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const ZK = (0, pK.memo)((function(KK) {
      let {
        note: wK,
        groups: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = (0, OK.e)();
      return (0, fK.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": pK("itemOdds:title"),
        tabIndex: 0,
        children: [(0, fK.jsx)("p", {
          className: "ItemOddsNote",
          children: wK
        }), (aK ? iK : iK.slice(0, 1)).map((KK => (0, fK.jsxs)("section", {
          children: [(0, fK.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, fK.jsx)(JK.e, {
              tier: KK.rarity
            })
          }), void 0 !== KK.note && (0, fK.jsx)("p", {
            className: "ItemOddsNote",
            children: KK.note
          }), (0, fK.jsx)("ul", {
            className: "ItemOddsItems",
            children: KK.items.map(((KK, wK) => {
              let {
                name: iK,
                probability: pK
              } = KK;
              return (0, fK.jsxs)("li", {
                children: [(0, fK.jsx)("span", {
                  children: iK
                }), (0, fK.jsx)("span", {
                  className: "ItemOddsChance",
                  children: oK(pK)
                })]
              }, wK)
            }))
          })]
        }, KK.rarity)))]
      })
    }));

    function xK(KK) {
      let {
        tickets: wK,
        oddsOpen: iK,
        onToggleOdds: pK
      } = KK;
      return (0, fK.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, fK.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: wK.map((KK => {
            let [wK, iK] = KK;
            return (0, fK.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [iK, " ", (0, fK.jsx)(JK.e, {
                tier: wK
              })]
            }, wK)
          }))
        }), (0, fK.jsx)(FK, {
          open: iK,
          onToggle: pK
        })]
      })
    }

    function yK(KK) {
      let {
        tickets: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), aK = (0, pK.useMemo)((() => wK.map((KK => {
        let [wK] = KK;
        const pK = function(KK) {
          const {
            enchantAtLevel: wK
          } = CK[KK].find((KK => void 0 !== KK.enchantAtLevel));
          return (0, IK.g)(wK).flatMap((KK => {
            let {
              item: wK,
              weight: iK
            } = KK;
            return iK > 0 ? [{
              levels: gK[wK],
              probability: iK
            }] : []
          }))
        }(wK).map((KK => {
          let {
            levels: wK,
            probability: iK
          } = KK;
          return `${wK}\xa0(${oK(iK)})`
        }));
        return {
          rarity: wK,
          note: iK("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: pK.join(", ")
          }),
          items: DK(wK).map((KK => {
            let {
              loot: {
                item: wK,
                amount: pK,
                enchantAtLevel: aK
              },
              probability: AK
            } = KK;
            const XK = void 0 === aK ? wK : iK("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: wK
            });
            return {
              name: 1 === pK ? XK : iK("seasonPassCurrencies:smpLotteryItemAmount", {
                item: XK,
                amount: pK
              }),
              probability: AK
            }
          }))
        }
      }))), [wK, iK]);
      return (0, fK.jsx)(ZK, {
        note: iK("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: aK
      })
    }
    var zK = iK(5948),
      SK = iK(2836),
      mK = iK(2219),
      TK = iK(4942),
      GK = iK(1974),
      EK = iK(7349),
      kK = iK(39494),
      lK = iK(5373),
      nK = iK(4756);

    function BK(KK) {
      let {
        reward: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        userContext: pK
      } = (0, uK.c)(), aK = (0, nK.e)(), AK = pK.getOwnedCosmeticPacks(), XK = (0, UK.w)(wK);
      if ("cosmetic" !== wK.kind || null === wK.pack || !AK.includes(wK.pack) || null === XK) return null;
      const VK = function(KK, wK, iK) {
        if (0 === Object.keys(iK.cosmetics).length) return null === iK.emote ? null : (0, lK.v)(KK).includes(iK.emote) ? [] : [
          ["emote", (0, lK.h)(KK, iK.emote)]
        ];
        return (0, lK.s)(KK, iK.cosmetics, wK)
      }(pK, AK, XK);
      if (null === VK) return null;
      const rK = 0 === VK.length;
      return (0, fK.jsxs)(GK.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: rK,
        onClick: () => {
          (0, kK.d)(pK, VK), aK()
        },
        children: [rK && (0, fK.jsx)(tK.b, {
          name: "check"
        }), iK(rK ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Kw = iK(39979),
      ww = iK(39986),
      iw = iK(5950);

    function pw(KK) {
      let {
        reward: wK,
        rewardKey: iK,
        tileState: aK,
        claiming: AK,
        hasHyperRank: XK,
        skipPrice: VK,
        confirmedSkipPrice: rK,
        boostChoice: WK,
        onClaim: UK,
        closePreview: vK,
        reopenPreview: sK
      } = KK;
      const {
        t: jK,
        selectedLanguage: RK
      } = (0, QK.C)(), cK = (0, SK.usePurchasesAllowed)(), [PK, uK] = (0, pK.useState)(!1), [YK, gK] = (0, pK.useState)(null), IK = (0, pK.useRef)(!1), LK = (0, pK.useRef)(!0), HK = (0, pK.useRef)(iK);
      HK.current = iK;
      const {
        tier: hK
      } = iK, NK = (0, iw.e)(wK);
      (0, pK.useEffect)((() => (LK.current = !0, () => {
        LK.current = !1
      })), []), (0, pK.useEffect)((() => {
        null === rK || IK.current || (IK.current = !0, uK(!0), (0, Kw.h)(hK, rK).then((KK => {
          LK.current ? (uK(!1), gK(KK)) : null !== KK && mK.i.showMessage({
            translationKey: KK
          })
        })))
      }), [rK, hK]);
      return (0, fK.jsxs)(fK.Fragment, {
        children: [(0, fK.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === aK && (0, fK.jsx)(BK, {
            reward: wK
          }), "claimable" === aK && (0, fK.jsx)(GK.k, {
            loading: AK,
            padDefaultFocus: !0,
            onClick: () => {
              UK(WK ? "use" : void 0)
            },
            children: jK(WK ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== VK || PK) && (0, fK.jsx)(GK.k, {
            className: "SeasonPassRewardPreviewSkip",
            loading: PK,
            padDefaultFocus: !0,
            onClick: () => {
              null !== VK && (async KK => {
                vK();
                const iK = await (0, Kw.d)(jK, RK.code, wK, hK, KK);
                sK(iK ? KK : null)
              })(VK)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${hK}:${VK}`
            },
            children: (0, fK.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [jK("seasonPass:skipToTier", {
                tier: hK
              }), (0, fK.jsx)("span", {
                children: "\xb7"
              }), (0, fK.jsx)(TK.k, {
                amount: null !== VK && void 0 !== VK ? VK : rK
              })]
            })
          }), !XK && cK && (0, fK.jsxs)(GK.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              vK(), (0, ww.h)(`seasonPassLocked:${NK}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: NK
            },
            children: [(0, fK.jsx)(qK.c, {}), " ", jK("homePage:getHyperRank")]
          })]
        }), "claimable" === aK && WK && (0, fK.jsxs)(dK.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: AK,
          onClick: () => {
            const KK = iK;
            UK("save").then((wK => {
              const iK = HK.current;
              wK && LK.current && iK.tier === KK.tier && iK.track === KK.track && vK()
            }))
          },
          children: [(0, fK.jsx)(EK.d, {}), jK("seasonPass:saveForLater")]
        }), null !== YK && (0, fK.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, fK.jsx)(tK.b, {
            name: "triangle-exclamation"
          }), " ", jK(YK)]
        })]
      })
    }
    var aw = iK(5360),
      Aw = iK(5691);
    let Xw = null;

    function Vw(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      rw((0, fK.jsx)(Uw, {
        reward: KK,
        rewardKey: wK,
        confirmedSkipPrice: iK
      }))
    }

    function rw(KK) {
      const wK = WK.NotificationProvider.showCustomPopup({
        body: KK
      });
      Xw = wK, wK.getResult().finally((() => {
        Xw === wK && (Xw = null)
      }))
    }

    function Qw() {
      var KK;
      null === (KK = Xw) || void 0 === KK || KK.tearDownNotification()
    }
    const Ww = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Uw(KK) {
      var wK;
      let {
        reward: iK,
        rewardKey: aK,
        confirmedSkipPrice: VK
      } = KK;
      const {
        t: rK,
        selectedLanguage: WK
      } = (0, QK.C)(), {
        userContext: cK
      } = (0, uK.c)(), YK = (0, sK.k)("listen"), gK = "loaded" === YK.status ? YK.view : null, IK = (0, UK.D)(iK), LK = (0, pK.useMemo)((() => null === IK ? (0, UK.w)(iK) : null), [iK, IK]), {
        tier: HK,
        track: hK
      } = aK, NK = null !== gK && HK === gK.config.tierCount, bK = null !== (wK = null === gK || void 0 === gK ? void 0 : gK.tileState(aK)) && void 0 !== wK ? wK : null, CK = (0, jK.g)((0, UK.o)(iK)), DK = (0, aw.y)(), JK = (0, pK.useMemo)((() => (0, UK.u)(iK)), [iK]), [MK, OK] = (0, pK.useState)(!1), dK = MK ? JK : null, eK = "superGemBonus" === iK.kind && "claimed" === bK ? iK.bundleSku : null, {
        bonuses: oK,
        loading: FK
      } = (0, Aw.b)(null !== eK), ZK = null === eK ? void 0 : oK.get(eK), SK = (null === ZK || void 0 === ZK ? void 0 : ZK.track) === hK ? "held" : bK;
      return (0, fK.jsxs)("div", {
        className: AK()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${hK}`, {
          SeasonPassRewardPreviewFinal: NK,
          SeasonPassRewardPreviewLottery: null !== JK
        }),
        children: [(0, fK.jsx)(RK.d, {
          children: (0, UK.n)(iK, rK, WK.code)
        }), (0, fK.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, fK.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: rK("seasonPass:previewTier", {
              tier: HK
            })
          }), (0, fK.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === hK ? (0, fK.jsx)(qK.c, {}) : (0, fK.jsx)(tK.b, {
              name: "star"
            }), rK("hyper" === hK ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), NK && (0, fK.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: rK("seasonPass:finalReward")
          })]
        }), (0, fK.jsxs)("div", {
          className: AK()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== CK.src
          }),
          style: null !== CK.src ? {
            "--previewGameArt": `url("${CK.src}")`
          } : void 0,
          children: [null !== IK && (0, fK.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, fK.jsx)(PK.d, {
              profileEffect: IK,
              name: cK.getPlayerName(),
              cosmetics: cK.getPlayerCosmetics()
            })
          }), null !== LK && (0, fK.jsx)(jw, {
            outfit: LK
          }), null !== dK && (0, fK.jsx)(yK, {
            tickets: dK
          }), null === IK && null === LK && null === dK && (0, fK.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, fK.jsx)(zK.b, {
              reward: iK
            })
          })]
        }), null !== JK && (0, fK.jsx)(xK, {
          tickets: JK,
          oddsOpen: MK,
          onToggleOdds: () => {
            OK(!MK)
          }
        }), null !== gK && null !== bK && "empty" !== bK && (0, fK.jsxs)(fK.Fragment, {
          children: [!FK && null !== SK && "empty" !== SK && (0, fK.jsxs)("div", {
            className: AK()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${SK}`),
            children: [(0, fK.jsx)(tK.b, {
              name: Ww[SK]
            }), vw(rK, gK, aK, SK, iK)]
          }), (0, fK.jsx)(pw, {
            reward: iK,
            rewardKey: aK,
            tileState: bK,
            claiming: "loaded" === YK.status && YK.claimingKeys.has((0, vK.r)(aK)),
            hasHyperRank: gK.state.hasHyperRank,
            skipPrice: (0, vK.p)(gK) && ("free" === hK || gK.state.hasHyperRank) ? (0, XK.h)(gK.config, gK.state.xp, HK) : null,
            confirmedSkipPrice: VK,
            boostChoice: (0, vK.q)(iK, gK, DK),
            onClaim: KK => sK.c.claim(aK, KK),
            closePreview: Qw,
            reopenPreview: KK => {
              Vw(iK, aK, KK)
            }
          })]
        })]
      })
    }

    function vw(KK, wK, iK, pK, aK) {
      let {
        tier: AK,
        track: XK
      } = iK;
      const VK = "hyper" === XK && !wK.state.hasHyperRank;
      switch (pK) {
        case "held":
          return "superGemBonus" === aK.kind ? KK("superGemBonuses:previewHeld", {
            bonus: aK.bonusGems.toLocaleString()
          }) : KK("seasonPass:claimed");
        case "claimed":
          return KK("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === aK.kind ? KK("superGemBonuses:previewClaimable") : KK("seasonPass:previewClaimable");
        case "needsHyper":
          return KK("seasonPass:previewNeedsHyper");
        default:
          return (0, vK.p)(wK) ? KK(VK ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: AK
          }) : KK("seasonPass:seasonOver")
      }
    }

    function sw(KK) {
      return void 0 !== KK && !((wK = KK).endsWith("_none") || wK === rK.f);
      var wK
    }

    function jw(KK) {
      let {
        outfit: wK,
        fallback: iK
      } = KK;
      const {
        userContext: aK
      } = (0, uK.c)(), AK = (0, pK.useRef)(null), {
        previewEmote: XK,
        playEmote: rK
      } = (0, YK.i)(), [QK, WK] = (0, pK.useState)(!1), UK = wK.emote, vK = sw(wK.cosmetics.cape) || sw(wK.cosmetics.back) ? VK.d.showcase.yaw : null;
      return QK && void 0 !== iK ? iK : (0, fK.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, fK.jsx)(cK.d, {
          ref: AK,
          framing: "showcase",
          forcedCosmetics: wK.cosmetics,
          turntableFromYaw: vK,
          Tr: XK.id,
          emotePlaySeq: XK.seq,
          onReady: () => {
            var KK, wK;
            null === (KK = AK.current) || void 0 === KK || KK.resetCamera(), null === (wK = AK.current) || void 0 === wK || wK.setAllCosmetics(aK.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== UK && rK(UK)
          },
          onSetupFailed: () => {
            WK(!0)
          }
        })
      })
    }
  },
  39979: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      h: () => sK
    });
    iK(6099);
    var pK = iK(59),
      aK = iK(2004),
      AK = iK(5454),
      XK = iK(5921),
      VK = iK(5309),
      rK = iK(5535),
      QK = iK(5948),
      WK = iK(1368);

    function UK(KK) {
      let {
        cancel: wK
      } = KK;
      const iK = null === (0, VK.d)();
      return (0, pK.useEffect)((() => {
        iK && wK()
      }), [iK]), null
    }

    function vK(KK, wK, iK, pK, aK) {
      return (0, rK.j)(KK("seasonPass:skipTitle"), (aK => (0, WK.jsxs)(WK.Fragment, {
        children: [(0, WK.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, WK.jsx)(QK.b, {
            reward: iK
          })
        }), (0, WK.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, WK.jsx)("b", {
            children: KK("seasonPass:skipCardTitle", {
              tier: pK
            })
          }), (0, WK.jsx)("span", {
            children: KK("seasonPass:skipCardDetail", {
              reward: (0, XK.n)(iK, KK, wK)
            })
          })]
        }), (0, WK.jsx)(UK, {
          cancel: aK
        })]
      })), aK, "seasonPassSkip")
    }
    async function sK(KK, wK) {
      const iK = await VK.c.skipToTier(KK, wK);
      return AK.premiumCurrencyWalletStore.refresh(), null === iK && (0, aK.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${KK}:${wK}`
      }), iK
    }
  },
  39494: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      f: () => XK
    });
    var pK = iK(2742),
      aK = iK(2018);
    const AK = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(KK, wK) {
        KK !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = KK;
        for (const [pK, aK] of wK) this.pending.set(pK, aK);
        if (null !== this.timer) return;
        const iK = this.lastSentAt + 1100 - Date.now();
        iK <= 0 ? this.send(KK) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iK), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(KK) {
        const wK = Array.from(this.pending, (KK => {
          let [wK, iK] = KK;
          return {
            wa: wK,
            ia: iK
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iK = ++this.sends;
        for (const {
            wa: aK
          }
          of wK) this.latestSend.set(aK, iK);
        const pK = KK => {
            for (const {
                wa: pK
              }
              of wK) this.latestSend.get(pK) === iK && (KK ? this.unsaved.delete(pK) : this.unsaved.set(pK, iK))
          },
          AK = this.heldWaiters;
        this.heldWaiters = [];
        const XK = aK.e.updateCosmetics(KK, wK).then((() => (pK(!0), !0)), (KK => (console.error("Failed to update cosmetics", KK), pK(!1), !1))),
          VK = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([VK, XK]).then((KK => {
          let [wK, iK] = KK;
          return this.sendsInFlight--, wK && iK
        })), this.inFlight.then((KK => {
          for (const wK of AK) wK(KK)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(KK) {
        return [...this.unsaved.values()].some((wK => wK > KK))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((KK => {
          this.heldWaiters.push(KK)
        }))
      }
    };

    function XK() {
      const KK = AK.sendCount;
      return {
        whenSaved: async () => {
          const wK = await AK.whenSaved();
          return AK.failedSince(KK) ? "failed" : wK ? "saved" : "unsaved"
        }
      }
    }

    function VK(KK, wK) {
      for (const [iK, pK] of wK) KK.setPlayerCosmetics(iK, pK);
      if (null === pK.gameBridge.latest("connectedGame").websocketUrl) AK.save(KK, wK);
      else
        for (const [iK, aK] of wK) pK.gameBridge.send("updateMyCosmetic", {
          wa: iK,
          ia: aK
        })
    }
  },
  39802: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => XK,
      g: () => UK,
      i: () => QK,
      l: () => rK
    });
    var pK = iK(146);
    const aK = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      AK = {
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

    function XK(KK) {
      var wK;
      return null !== (wK = AK[KK]) && void 0 !== wK ? wK : {
        translationKey: ""
      }
    }
    const VK = {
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

    function rK(KK) {
      return aK.includes(KK)
    }

    function QK(KK) {
      var wK;
      return !0 === (null === KK || void 0 === KK || null === (wK = KK.customAttributes) || void 0 === wK ? void 0 : wK.cannotEnchant)
    }

    function WK(KK) {
      const wK = Math.sin(KK / 80),
        iK = KK => {
          if (KK <= 0) return 0;
          if (KK > 1) return 1;
          let wK = 0;
          const iK = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let pK = 0; pK < iK.length; pK++) {
            wK += (pK % 2 === 0 ? 1 : -1) * iK[pK] * Math.pow(KK, 2 + pK) / (2 + pK)
          }
          return 72 * wK
        },
        pK = .3 - .78 * wK,
        aK = .5 - .78 * wK,
        AK = .6 - .7 * wK,
        XK = .8 - .6 * wK;
      let VK = iK(pK),
        rK = iK(aK) - VK,
        QK = iK(AK) - rK - VK,
        WK = iK(XK) - QK - rK - VK;
      pK < .041 && (rK /= 1 - VK, QK /= 1 - VK, WK /= 1 - VK, VK = 0), aK < .041 && (VK /= 1 - rK, QK /= 1 - rK, WK /= 1 - rK, rK = 0), AK < .041 && (VK /= 1 - QK, rK /= 1 - QK, WK /= 1 - QK, QK = 0), XK < .041 && (VK /= 1 - WK, rK /= 1 - WK, QK /= 1 - WK, WK = 0);
      return {
        commonProb: VK,
        uncommonProb: rK,
        rareProb: QK,
        epicProb: WK,
        legendaryProb: 1 - (WK + QK + rK + VK)
      }
    }

    function UK(KK) {
      const {
        commonProb: wK,
        uncommonProb: iK,
        rareProb: pK,
        epicProb: aK,
        legendaryProb: AK
      } = WK(KK);
      return [{
        item: "Tier 1",
        weight: wK
      }, {
        item: "Tier 2",
        weight: iK
      }, {
        item: "Tier 3",
        weight: pK
      }, {
        item: "Tier 4",
        weight: aK
      }, {
        item: "Tier 5",
        weight: AK
      }]
    }

    function vK(KK, wK) {
      const {
        min: iK,
        max: aK
      } = VK[KK][wK], AK = pK.b.sampleUniformIntDistribution(iK, aK, "includeMax");
      return {
        ...WK(AK),
        level: AK
      }
    }
  },
  39995: () => {},
  39997: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);