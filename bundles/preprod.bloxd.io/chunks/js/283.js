export const id = 283;
export const ids = [283];
export const modules = {
  40514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => TU,
      f: () => fU,
      j: () => rU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(2132),
      dU = aU(419),
      HU = aU(4990),
      sU = aU(1609),
      hU = aU(2865),
      DU = aU(2018),
      vU = aU(2955),
      AU = aU(4122),
      nU = aU(4201),
      MU = aU(5590),
      KU = aU(4876),
      VU = aU(5854),
      bU = aU(6271),
      CU = aU(1455);

    function rU(UU, pU) {
      (0, hU.usePurchasesAllowed)(), (0, VU.g)();
      const aU = pU && (0, XU.i)(dU.e.id, Date.now());
      return (0, KU.g)() && (!UU || aU)
    }

    function TU(UU) {
      let {
        waitingCount: pU,
        hasHyperRank: aU,
        accruing: EU
      } = UU;
      const {
        t: hU
      } = (0, sU.J)(), AU = rU(aU, EU), KU = EU && (0, XU.i)(dU.e.id, Date.now()), VU = (0, bU.g)(AU && KU);
      if (!AU) return null;
      const TU = () => {
          (0, MU.c)({
            productId: HU.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        WU = cU()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: VU
        });
      return aU ? (0, CU.jsxs)("div", {
        className: WU,
        children: [(0, CU.jsxs)(DU.o, {
          className: "SeasonPassHyperUpsellButton",
          onClick: TU,
          children: [nU.b, " ", hU("homePage:giftHyperRank")]
        }), VU && (0, CU.jsx)(bU.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, CU.jsxs)("div", {
        className: WU,
        children: [pU > 0 && (0, CU.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === pU ? hU("seasonPass:hyperRewardWaiting") : hU("seasonPass:hyperRewardsWaiting", {
            count: pU
          })
        }), (0, CU.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, CU.jsxs)(DU.o, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              fU("seasonPass")
            },
            children: [(0, CU.jsx)(vU.e, {}), " ", hU("homePage:getHyperRank")]
          }), pU > 0 && (0, CU.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: pU
          })]
        }), KU && (0, CU.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, CU.jsxs)(DU.V, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: hU("homePage:giftHyperRank"),
            onClick: TU,
            children: [nU.b, VU ? (0, CU.jsxs)(CU.Fragment, {
              children: [(0, CU.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", hU("homePage:giftHyperRank")]
              }), (0, CU.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", hU("general:gift")]
              })]
            }) : (0, CU.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", hU("general:gift")]
            })]
          }), VU && (0, CU.jsx)(bU.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function fU(UU) {
      (0, XU.i)(dU.e.id, Date.now()) ? (0, MU.c)({
        productId: HU.k.id,
        start: "me",
        source: UU
      }) : (0, AU.v)({
        mode: "self",
        source: UU,
        openItem: "superRank"
      })
    }
  },
  40500: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => Vp,
      d: () => vp,
      e: () => Dp,
      g: () => hp
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(5461),
      HU = aU(3828),
      sU = aU(428);
    var hU = aU(1609),
      DU = aU(1897),
      vU = aU(6076),
      AU = aU(5418),
      nU = aU(5414),
      MU = aU(6115),
      KU = aU(1932),
      VU = aU(1702),
      bU = aU(3817),
      CU = aU(5874),
      rU = aU(1482),
      TU = aU(5883),
      fU = aU(2955);
    const WU = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var qU = aU(40338);
    const lU = 10,
      RU = 20,
      FU = 45,
      PU = 60,
      IU = 80,
      ZU = {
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
          enchantAtLevel: lU
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: lU
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: lU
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
          enchantAtLevel: RU
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: RU
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: RU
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
          enchantAtLevel: FU
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: FU
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: FU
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
          enchantAtLevel: PU
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: PU
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: PU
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
          enchantAtLevel: IU
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: IU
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
          enchantAtLevel: IU
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: IU
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: IU
        }]
      };

    function xU(UU) {
      const pU = ZU[UU];
      return pU.map((UU => ({
        loot: UU,
        probability: 1 / pU.length
      })))
    }

    function zU(UU) {
      const {
        enchantAtLevel: pU
      } = ZU[UU].find((UU => void 0 !== UU.enchantAtLevel));
      return (0, qU.l)(pU).flatMap((UU => {
        let {
          item: pU,
          weight: aU
        } = UU;
        return aU > 0 ? [{
          levels: WU[pU],
          probability: aU
        }] : []
      }))
    }
    var BU = aU(5902),
      uU = aU(1628),
      YU = aU(7997),
      NU = aU(3166),
      LU = aU(1455);
    const GU = new Intl.NumberFormat(uU.c.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function SU(UU) {
      return UU > 0 && UU < .001 ? `<${GU.format(.001)}` : GU.format(UU)
    }

    function iU(UU) {
      let {
        open: pU,
        onToggle: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, LU.jsx)(NU.d, {
        className: "ItemOddsToggle",
        onClick: aU,
        children: EU(pU ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const jU = (0, EU.memo)((function(UU) {
      let {
        note: pU,
        groups: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = (0, YU.e)();
      return (0, LU.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": EU("itemOdds:title"),
        tabIndex: 0,
        children: [(0, LU.jsx)("p", {
          className: "ItemOddsNote",
          children: pU
        }), (cU ? aU : aU.slice(0, 1)).map((UU => (0, LU.jsxs)("section", {
          children: [(0, LU.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, LU.jsx)(BU.c, {
              tier: UU.rarity
            })
          }), void 0 !== UU.note && (0, LU.jsx)("p", {
            className: "ItemOddsNote",
            children: UU.note
          }), (0, LU.jsx)("ul", {
            className: "ItemOddsItems",
            children: UU.items.map(((UU, pU) => {
              let {
                name: aU,
                probability: EU
              } = UU;
              return (0, LU.jsxs)("li", {
                children: [(0, LU.jsx)("span", {
                  children: aU
                }), (0, LU.jsx)("span", {
                  className: "ItemOddsChance",
                  children: SU(EU)
                })]
              }, pU)
            }))
          })]
        }, UU.rarity)))]
      })
    }));

    function eU(UU) {
      let {
        tickets: pU,
        oddsOpen: aU,
        onToggleOdds: EU
      } = UU;
      return (0, LU.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, LU.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: pU.map((UU => {
            let [pU, aU] = UU;
            return (0, LU.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [aU, " ", (0, LU.jsx)(BU.c, {
                tier: pU
              })]
            }, pU)
          }))
        }), (0, LU.jsx)(iU, {
          open: aU,
          onToggle: EU
        })]
      })
    }

    function QU(UU) {
      let {
        tickets: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), cU = (0, EU.useMemo)((() => pU.map((UU => {
        let [pU] = UU;
        const EU = zU(pU).map((UU => {
          let {
            levels: pU,
            probability: aU
          } = UU;
          return `${pU}\xa0(${SU(aU)})`
        }));
        return {
          rarity: pU,
          note: aU("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: EU.join(", ")
          }),
          items: xU(pU).map((UU => {
            let {
              loot: {
                item: pU,
                amount: EU,
                enchantAtLevel: cU
              },
              probability: XU
            } = UU;
            const dU = void 0 === cU ? pU : aU("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: pU
            });
            return {
              name: 1 === EU ? dU : aU("seasonPassCurrencies:smpLotteryItemAmount", {
                item: dU,
                amount: EU
              }),
              probability: XU
            }
          }))
        }
      }))), [pU, aU]);
      return (0, LU.jsx)(jU, {
        note: aU("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: cU
      })
    }
    var tU = aU(6098),
      JU = aU(2865),
      yU = aU(2265),
      kU = aU(5038),
      oU = aU(2018),
      gU = aU(7481),
      mU = aU(40021),
      wU = aU(5483),
      OU = aU(4831);

    function Up(UU) {
      let {
        reward: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        userContext: EU
      } = (0, rU.d)(), cU = (0, OU.e)(), XU = EU.getOwnedCosmeticPacks(), dU = (0, vU.v)(pU);
      if ("cosmetic" !== pU.kind || null === pU.pack || !XU.includes(pU.pack) || null === dU) return null;
      const HU = pp(EU, XU, dU);
      if (null === HU) return null;
      const sU = 0 === HU.length;
      return (0, LU.jsxs)(oU.c, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: sU,
        onClick: () => {
          (0, mU.b)(EU, HU), cU()
        },
        children: [sU && (0, LU.jsx)(KU.d, {
          name: "check"
        }), aU(sU ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function pp(UU, pU, aU) {
      return 0 === Object.keys(aU.cosmetics).length ? null === aU.emote ? null : (0, wU.t)(UU).includes(aU.emote) ? [] : [
        ["emote", (0, wU.i)(UU, aU.emote)]
      ] : (0, wU.r)(UU, aU.cosmetics, pU)
    }
    var ap = aU(40507),
      Ep = aU(40514),
      cp = aU(6107);

    function Xp(UU) {
      let {
        reward: pU,
        rewardKey: aU,
        tileState: cU,
        claiming: XU,
        hasHyperRank: dU,
        skipPrice: HU,
        confirmedSkipPrice: sU,
        boostChoice: DU,
        onClaim: vU,
        closePreview: AU,
        reopenPreview: nU
      } = UU;
      const {
        t: MU,
        selectedLanguage: VU
      } = (0, hU.J)(), bU = (0, JU.usePurchasesAllowed)(), [CU, rU] = (0, EU.useState)(!1), [TU, WU] = (0, EU.useState)(null), qU = (0, EU.useRef)(!1), lU = (0, EU.useRef)(!0), RU = (0, EU.useRef)(aU);
      RU.current = aU;
      const {
        tier: FU
      } = aU, PU = (0, cp.e)(pU);
      (0, EU.useEffect)((() => (lU.current = !0, () => {
        lU.current = !1
      })), []), (0, EU.useEffect)((() => {
        null === sU || qU.current || (qU.current = !0, rU(!0), (0, ap.g)(FU, sU).then((UU => {
          lU.current ? (rU(!1), WU(UU)) : null !== UU && yU.k.showMessage({
            translationKey: UU
          })
        })))
      }), [sU, FU]);
      const IU = async UU => {
        AU();
        const aU = await (0, ap.e)(MU, VU.code, pU, FU, UU);
        nU(aU ? UU : null)
      };
      return (0, LU.jsxs)(LU.Fragment, {
        children: [(0, LU.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === cU && (0, LU.jsx)(Up, {
            reward: pU
          }), "claimable" === cU && (0, LU.jsx)(oU.j, {
            loading: XU,
            padDefaultFocus: !0,
            onClick: () => {
              vU(DU ? "use" : void 0)
            },
            children: MU(DU ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== HU || CU) && (0, LU.jsx)(oU.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: CU,
            padDefaultFocus: !0,
            onClick: () => {
              null !== HU && IU(HU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${FU}:${HU}`
            },
            children: (0, LU.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [MU("seasonPass:skipToTier", {
                tier: FU
              }), (0, LU.jsx)("span", {
                children: "\xb7"
              }), (0, LU.jsx)(kU.j, {
                amount: null !== HU && void 0 !== HU ? HU : sU
              })]
            })
          }), !dU && bU && (0, LU.jsxs)(oU.o, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              AU(), (0, Ep.f)(`seasonPassLocked:${PU}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: PU
            },
            children: [(0, LU.jsx)(fU.e, {}), " ", MU("homePage:getHyperRank")]
          })]
        }), "claimable" === cU && DU && (0, LU.jsxs)(NU.d, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: XU,
          onClick: () => {
            const UU = aU;
            vU("save").then((pU => {
              const aU = RU.current;
              pU && lU.current && aU.tier === UU.tier && aU.track === UU.track && AU()
            }))
          },
          children: [(0, LU.jsx)(gU.e, {}), MU("seasonPass:saveForLater")]
        }), null !== TU && (0, LU.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, LU.jsx)(KU.d, {
            name: "triangle-exclamation"
          }), " ", MU(TU)]
        })]
      })
    }
    var dp = aU(5467),
      Hp = aU(5829);
    let sp = null;

    function hp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Dp((0, LU.jsx)(np, {
        reward: UU,
        rewardKey: pU,
        confirmedSkipPrice: aU
      }))
    }

    function Dp(UU) {
      const pU = DU.NotificationProvider.showCustomPopup({
        body: UU
      });
      sp = pU, pU.getResult().finally((() => {
        sp === pU && (sp = null)
      }))
    }

    function vp() {
      var UU;
      null === (UU = sp) || void 0 === UU || UU.tearDownNotification()
    }
    const Ap = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function np(UU) {
      var pU;
      let {
        reward: aU,
        rewardKey: cU,
        confirmedSkipPrice: HU
      } = UU;
      const {
        t: sU,
        selectedLanguage: DU
      } = (0, hU.J)(), {
        userContext: bU
      } = (0, rU.d)(), TU = (0, nU.g)("listen"), WU = "loaded" === TU.status ? TU.view : null, qU = (0, vU.z)(aU), lU = (0, EU.useMemo)((() => null === qU ? (0, vU.v)(aU) : null), [aU, qU]), {
        tier: RU,
        track: FU
      } = cU, PU = null !== WU && RU === WU.config.tierCount, IU = null !== (pU = null === WU || void 0 === WU ? void 0 : WU.tileState(cU)) && void 0 !== pU ? pU : null, ZU = (0, MU.g)((0, vU.o)(aU)), xU = (0, dp.w)(), zU = (0, EU.useMemo)((() => (0, vU.u)(aU)), [aU]), [BU, uU] = (0, EU.useState)(!1), YU = BU ? zU : null, NU = "superGemBonus" === aU.kind && "claimed" === IU ? aU.bundleSku : null, {
        bonuses: GU,
        loading: SU
      } = (0, Hp.b)(null !== NU), iU = null === NU ? void 0 : GU.get(NU), jU = (null === iU || void 0 === iU ? void 0 : iU.track) === FU ? "held" : IU;
      return (0, LU.jsxs)("div", {
        className: XU()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${FU}`, {
          SeasonPassRewardPreviewFinal: PU,
          SeasonPassRewardPreviewLottery: null !== zU
        }),
        children: [(0, LU.jsx)(VU.c, {
          children: (0, vU.m)(aU, sU, DU.code)
        }), (0, LU.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, LU.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: sU("seasonPass:previewTier", {
              tier: RU
            })
          }), (0, LU.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === FU ? (0, LU.jsx)(fU.e, {}) : (0, LU.jsx)(KU.d, {
              name: "star"
            }), sU("hyper" === FU ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), PU && (0, LU.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: sU("seasonPass:finalReward")
          })]
        }), (0, LU.jsxs)("div", {
          className: XU()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== ZU.src
          }),
          style: null !== ZU.src ? {
            "--previewGameArt": `url("${ZU.src}")`
          } : void 0,
          children: [null !== qU && (0, LU.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, LU.jsx)(CU.e, {
              profileEffect: qU,
              name: bU.getPlayerName(),
              cosmetics: bU.getPlayerCosmetics()
            })
          }), null !== lU && (0, LU.jsx)(Vp, {
            outfit: lU
          }), null !== YU && (0, LU.jsx)(QU, {
            tickets: YU
          }), null === qU && null === lU && null === YU && (0, LU.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, LU.jsx)(tU.d, {
              reward: aU
            })
          })]
        }), null !== zU && (0, LU.jsx)(eU, {
          tickets: zU,
          oddsOpen: BU,
          onToggleOdds: () => {
            uU(!BU)
          }
        }), null !== WU && null !== IU && "empty" !== IU && (0, LU.jsxs)(LU.Fragment, {
          children: [!SU && null !== jU && "empty" !== jU && (0, LU.jsxs)("div", {
            className: XU()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${jU}`),
            children: [(0, LU.jsx)(KU.d, {
              name: Ap[jU]
            }), Mp(sU, WU, cU, jU, aU)]
          }), (0, LU.jsx)(Xp, {
            reward: aU,
            rewardKey: cU,
            tileState: IU,
            claiming: "loaded" === TU.status && TU.claimingKeys.has((0, AU.u)(cU)),
            hasHyperRank: WU.state.hasHyperRank,
            skipPrice: (0, AU.r)(WU) && ("free" === FU || WU.state.hasHyperRank) ? (0, dU.h)(WU.config, WU.state.xp, RU) : null,
            confirmedSkipPrice: HU,
            boostChoice: (0, AU.s)(aU, WU, xU),
            onClaim: UU => nU.b.claim(cU, UU),
            closePreview: vp,
            reopenPreview: UU => {
              hp(aU, cU, UU)
            }
          })]
        })]
      })
    }

    function Mp(UU, pU, aU, EU, cU) {
      let {
        tier: XU,
        track: dU
      } = aU;
      const HU = "hyper" === dU && !pU.state.hasHyperRank;
      switch (EU) {
        case "held":
          return "superGemBonus" === cU.kind ? UU("superGemBonuses:previewHeld", {
            bonus: cU.bonusGems.toLocaleString()
          }) : UU("seasonPass:claimed");
        case "claimed":
          return UU("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === cU.kind ? UU("superGemBonuses:previewClaimable") : UU("seasonPass:previewClaimable");
        case "needsHyper":
          return UU("seasonPass:previewNeedsHyper");
        default:
          return (0, AU.r)(pU) ? UU(HU ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: XU
          }) : UU("seasonPass:seasonOver")
      }
    }

    function Kp(UU) {
      return void 0 !== UU && !((pU = UU).endsWith("_none") || pU === sU.c);
      var pU
    }

    function Vp(UU) {
      let {
        outfit: pU,
        fallback: aU
      } = UU;
      const {
        userContext: cU
      } = (0, rU.d)(), XU = (0, EU.useRef)(null), {
        previewEmote: dU,
        playEmote: sU
      } = (0, TU.f)(), [hU, DU] = (0, EU.useState)(!1), vU = pU.emote, AU = Kp(pU.cosmetics.cape) || Kp(pU.cosmetics.back) ? HU.b.showcase.yaw : null;
      return hU && void 0 !== aU ? aU : (0, LU.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, LU.jsx)(bU.c, {
          ref: XU,
          framing: "showcase",
          forcedCosmetics: pU.cosmetics,
          turntableFromYaw: AU,
          rs: dU.id,
          emotePlaySeq: dU.seq,
          onReady: () => {
            var UU, pU;
            null === (UU = XU.current) || void 0 === UU || UU.resetCamera(), null === (pU = XU.current) || void 0 === pU || pU.setAllCosmetics(cU.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== vU && sU(vU)
          },
          onSetupFailed: () => {
            DU(!0)
          }
        })
      })
    }
  },
  40507: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      g: () => nU
    });
    aU(6273);
    var EU = aU(76),
      cU = aU(2038),
      XU = aU(5559),
      dU = aU(6076),
      HU = aU(5414),
      sU = aU(5647),
      hU = aU(6098),
      DU = aU(1455);

    function vU(UU) {
      let {
        cancel: pU
      } = UU;
      const aU = null === (0, HU.d)();
      return (0, EU.useEffect)((() => {
        aU && pU()
      }), [aU]), null
    }

    function AU(UU, pU, aU, EU, cU) {
      return (0, sU.j)(UU("seasonPass:skipTitle"), (cU => (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, DU.jsx)(hU.d, {
            reward: aU
          })
        }), (0, DU.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, DU.jsx)("b", {
            children: UU("seasonPass:skipCardTitle", {
              tier: EU
            })
          }), (0, DU.jsx)("span", {
            children: UU("seasonPass:skipCardDetail", {
              reward: (0, dU.m)(aU, UU, pU)
            })
          })]
        }), (0, DU.jsx)(vU, {
          cancel: cU
        })]
      })), cU, "seasonPassSkip")
    }
    async function nU(UU, pU) {
      const aU = await HU.b.skipToTier(UU, pU);
      return XU.premiumCurrencyWalletStore.refresh(), null === aU && (0, cU.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${UU}:${pU}`
      }), aU
    }
  },
  40021: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => dU
    });
    var EU = aU(2760),
      cU = aU(2056);
    const XU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(UU, pU) {
        UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
        for (const [EU, cU] of pU) this.pending.set(EU, cU);
        if (null !== this.timer) return;
        const aU = this.lastSentAt + 1100 - Date.now();
        aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const pU = Array.from(this.pending, (UU => {
          let [pU, aU] = UU;
          return {
            rX: pU,
            TX: aU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aU = ++this.sends;
        for (const {
            rX: cU
          }
          of pU) this.latestSend.set(cU, aU);
        const EU = UU => {
            for (const {
                rX: EU
              }
              of pU) this.latestSend.get(EU) === aU && (UU ? this.unsaved.delete(EU) : this.unsaved.set(EU, aU))
          },
          XU = this.heldWaiters;
        this.heldWaiters = [];
        const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
          HU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HU, dU]).then((UU => {
          let [pU, aU] = UU;
          return this.sendsInFlight--, pU && aU
        })), this.inFlight.then((UU => {
          for (const pU of XU) pU(UU)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(UU) {
        return [...this.unsaved.values()].some((pU => pU > UU))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function dU() {
      const UU = XU.sendCount;
      return {
        whenSaved: async () => {
          const pU = await XU.whenSaved();
          return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
        }
      }
    }

    function HU(UU, pU) {
      for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
      if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
      else
        for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
          rX: aU,
          TX: cU
        })
    }
  },
  40338: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      i: () => dU,
      l: () => vU,
      o: () => hU,
      s: () => sU
    });
    var EU = aU(153);
    const cU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      XU = {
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

    function dU(UU) {
      var pU;
      return null !== (pU = XU[UU]) && void 0 !== pU ? pU : {
        translationKey: ""
      }
    }
    const HU = {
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

    function sU(UU) {
      return cU.includes(UU)
    }

    function hU(UU) {
      var pU;
      return !0 === (null === UU || void 0 === UU || null === (pU = UU.customAttributes) || void 0 === pU ? void 0 : pU.cannotEnchant)
    }

    function DU(UU) {
      const pU = Math.sin(UU / 80),
        aU = UU => {
          if (UU <= 0) return 0;
          if (UU > 1) return 1;
          let pU = 0;
          const aU = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let EU = 0; EU < aU.length; EU++) {
            pU += (EU % 2 === 0 ? 1 : -1) * aU[EU] * Math.pow(UU, 2 + EU) / (2 + EU)
          }
          return 72 * pU
        },
        EU = .3 - .78 * pU,
        cU = .5 - .78 * pU,
        XU = .6 - .7 * pU,
        dU = .8 - .6 * pU;
      let HU = aU(EU),
        sU = aU(cU) - HU,
        hU = aU(XU) - sU - HU,
        DU = aU(dU) - hU - sU - HU;
      EU < .041 && (sU /= 1 - HU, hU /= 1 - HU, DU /= 1 - HU, HU = 0), cU < .041 && (HU /= 1 - sU, hU /= 1 - sU, DU /= 1 - sU, sU = 0), XU < .041 && (HU /= 1 - hU, sU /= 1 - hU, DU /= 1 - hU, hU = 0), dU < .041 && (HU /= 1 - DU, sU /= 1 - DU, hU /= 1 - DU, DU = 0);
      return {
        commonProb: HU,
        uncommonProb: sU,
        rareProb: hU,
        epicProb: DU,
        legendaryProb: 1 - (DU + hU + sU + HU)
      }
    }

    function vU(UU) {
      const {
        commonProb: pU,
        uncommonProb: aU,
        rareProb: EU,
        epicProb: cU,
        legendaryProb: XU
      } = DU(UU);
      return [{
        item: "Tier 1",
        weight: pU
      }, {
        item: "Tier 2",
        weight: aU
      }, {
        item: "Tier 3",
        weight: EU
      }, {
        item: "Tier 4",
        weight: cU
      }, {
        item: "Tier 5",
        weight: XU
      }]
    }

    function AU(UU, pU) {
      const {
        min: aU,
        max: cU
      } = HU[UU][pU], XU = EU.e.sampleUniformIntDistribution(aU, cU, "includeMax");
      return {
        ...DU(XU),
        level: XU
      }
    }
  },
  40528: () => {},
  40532: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);