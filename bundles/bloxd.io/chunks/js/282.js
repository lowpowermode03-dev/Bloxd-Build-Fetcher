export const id = 282;
export const ids = [282];
export const modules = {
  40245: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => WD,
      e: () => wD,
      h: () => bD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(2138),
      TD = aD(398),
      vD = aD(4849),
      nD = aD(1522),
      sD = aD(2852),
      ID = aD(2012),
      uD = aD(2935),
      yD = aD(4070),
      SD = aD(4117),
      CD = aD(5463),
      FD = aD(4737),
      jD = aD(5741),
      VD = aD(6150),
      eD = aD(1435);

    function bD(DD, ED) {
      (0, sD.usePurchasesAllowed)(), (0, jD.g)();
      const aD = ED && (0, kD.d)(TD.f.id, Date.now());
      return (0, FD.q)() && (!DD || aD)
    }

    function WD(DD) {
      let {
        waitingCount: ED,
        hasHyperRank: aD,
        accruing: cD
      } = DD;
      const {
        t: sD
      } = (0, nD.H)(), yD = bD(aD, cD), FD = cD && (0, kD.d)(TD.f.id, Date.now()), jD = (0, VD.d)(yD && FD);
      if (!yD) return null;
      const WD = () => {
          (0, CD.b)({
            productId: vD.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        MD = mD()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: jD
        });
      return aD ? (0, eD.jsxs)("div", {
        className: MD,
        children: [(0, eD.jsxs)(ID.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: WD,
          children: [SD.e, " ", sD("homePage:giftHyperRank")]
        }), jD && (0, eD.jsx)(VD.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, eD.jsxs)("div", {
        className: MD,
        children: [ED > 0 && (0, eD.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ED ? sD("seasonPass:hyperRewardWaiting") : sD("seasonPass:hyperRewardsWaiting", {
            count: ED
          })
        }), (0, eD.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, eD.jsxs)(ID.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              wD("seasonPass")
            },
            children: [(0, eD.jsx)(uD.e, {}), " ", sD("homePage:getHyperRank")]
          }), ED > 0 && (0, eD.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ED
          })]
        }), FD && (0, eD.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, eD.jsxs)(ID.Y, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: sD("homePage:giftHyperRank"),
            onClick: WD,
            children: [SD.e, jD ? (0, eD.jsxs)(eD.Fragment, {
              children: [(0, eD.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", sD("homePage:giftHyperRank")]
              }), (0, eD.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", sD("general:gift")]
              })]
            }) : (0, eD.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", sD("general:gift")]
            })]
          }), jD && (0, eD.jsx)(VD.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function wD(DD) {
      (0, kD.d)(TD.f.id, Date.now()) ? (0, CD.b)({
        productId: vD.k.id,
        start: "me",
        source: DD
      }) : (0, yD.s)({
        mode: "self",
        source: DD,
        openItem: "superRank"
      })
    }
  },
  40235: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => CE,
      h: () => sE,
      i: () => nE,
      k: () => vE
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(5347),
      vD = aD(3814),
      nD = aD(409);
    var sD = aD(1522),
      ID = aD(1870),
      uD = aD(5972),
      yD = aD(5296),
      SD = aD(5288),
      CD = aD(6015),
      FD = aD(1911),
      jD = aD(1642),
      VD = aD(3798),
      eD = aD(5762),
      bD = aD(1454),
      WD = aD(5771),
      wD = aD(2935);
    const MD = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var AD = aD(40067);
    const PD = 10,
      ND = 20,
      GD = 45,
      tD = 60,
      KD = 80,
      HD = {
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
          enchantAtLevel: PD
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: PD
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: PD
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
          enchantAtLevel: ND
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: ND
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: ND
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
          enchantAtLevel: GD
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: GD
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: GD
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
          enchantAtLevel: tD
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: tD
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: tD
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
          enchantAtLevel: KD
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: KD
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
          enchantAtLevel: KD
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: KD
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: KD
        }]
      };

    function QD(DD) {
      const ED = HD[DD];
      return ED.map((DD => ({
        loot: DD,
        probability: 1 / ED.length
      })))
    }
    var rD = aD(5785),
      qD = aD(1559),
      BD = aD(7871),
      JD = aD(3132),
      RD = aD(1435);
    const XD = new Intl.NumberFormat(qD.e.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function oD(DD) {
      return DD > 0 && DD < .001 ? `<${XD.format(.001)}` : XD.format(DD)
    }

    function LD(DD) {
      let {
        open: ED,
        onToggle: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, RD.jsx)(JD.e, {
        className: "ItemOddsToggle",
        onClick: aD,
        children: cD(ED ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const xD = (0, cD.memo)((function(DD) {
      let {
        note: ED,
        groups: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = (0, BD.d)();
      return (0, RD.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": cD("itemOdds:title"),
        tabIndex: 0,
        children: [(0, RD.jsx)("p", {
          className: "ItemOddsNote",
          children: ED
        }), (mD ? aD : aD.slice(0, 1)).map((DD => (0, RD.jsxs)("section", {
          children: [(0, RD.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, RD.jsx)(rD.e, {
              tier: DD.rarity
            })
          }), void 0 !== DD.note && (0, RD.jsx)("p", {
            className: "ItemOddsNote",
            children: DD.note
          }), (0, RD.jsx)("ul", {
            className: "ItemOddsItems",
            children: DD.items.map(((DD, ED) => {
              let {
                name: aD,
                probability: cD
              } = DD;
              return (0, RD.jsxs)("li", {
                children: [(0, RD.jsx)("span", {
                  children: aD
                }), (0, RD.jsx)("span", {
                  className: "ItemOddsChance",
                  children: oD(cD)
                })]
              }, ED)
            }))
          })]
        }, DD.rarity)))]
      })
    }));

    function iD(DD) {
      let {
        tickets: ED,
        oddsOpen: aD,
        onToggleOdds: cD
      } = DD;
      return (0, RD.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, RD.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: ED.map((DD => {
            let [ED, aD] = DD;
            return (0, RD.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [aD, " ", (0, RD.jsx)(rD.e, {
                tier: ED
              })]
            }, ED)
          }))
        }), (0, RD.jsx)(LD, {
          open: aD,
          onToggle: cD
        })]
      })
    }

    function zD(DD) {
      let {
        tickets: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), mD = (0, cD.useMemo)((() => ED.map((DD => {
        let [ED] = DD;
        const cD = function(DD) {
          const {
            enchantAtLevel: ED
          } = HD[DD].find((DD => void 0 !== DD.enchantAtLevel));
          return (0, AD.h)(ED).flatMap((DD => {
            let {
              item: ED,
              weight: aD
            } = DD;
            return aD > 0 ? [{
              levels: MD[ED],
              probability: aD
            }] : []
          }))
        }(ED).map((DD => {
          let {
            levels: ED,
            probability: aD
          } = DD;
          return `${ED}\xa0(${oD(aD)})`
        }));
        return {
          rarity: ED,
          note: aD("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: cD.join(", ")
          }),
          items: QD(ED).map((DD => {
            let {
              loot: {
                item: ED,
                amount: cD,
                enchantAtLevel: mD
              },
              probability: kD
            } = DD;
            const TD = void 0 === mD ? ED : aD("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: ED
            });
            return {
              name: 1 === cD ? TD : aD("seasonPassCurrencies:smpLotteryItemAmount", {
                item: TD,
                amount: cD
              }),
              probability: kD
            }
          }))
        }
      }))), [ED, aD]);
      return (0, RD.jsx)(xD, {
        note: aD("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: mD
      })
    }
    var fD = aD(6001),
      lD = aD(2852),
      hD = aD(2255),
      YD = aD(4904),
      UD = aD(2012),
      pD = aD(7418),
      gD = aD(39753),
      ZD = aD(5362),
      OD = aD(4711);

    function dD(DD) {
      let {
        reward: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        userContext: cD
      } = (0, bD.d)(), mD = (0, OD.b)(), kD = cD.getOwnedCosmeticPacks(), TD = (0, uD.y)(ED);
      if ("cosmetic" !== ED.kind || null === ED.pack || !kD.includes(ED.pack) || null === TD) return null;
      const vD = function(DD, ED, aD) {
        if (0 === Object.keys(aD.cosmetics).length) return null === aD.emote ? null : (0, ZD.v)(DD).includes(aD.emote) ? [] : [
          ["emote", (0, ZD.g)(DD, aD.emote)]
        ];
        return (0, ZD.s)(DD, aD.cosmetics, ED)
      }(cD, kD, TD);
      if (null === vD) return null;
      const nD = 0 === vD.length;
      return (0, RD.jsxs)(UD.h, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: nD,
        onClick: () => {
          (0, gD.d)(cD, vD), mD()
        },
        children: [nD && (0, RD.jsx)(FD.e, {
          name: "check"
        }), aD(nD ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var DE = aD(40237),
      EE = aD(40245),
      aE = aD(6008);

    function cE(DD) {
      let {
        reward: ED,
        rewardKey: aD,
        tileState: mD,
        claiming: kD,
        hasHyperRank: TD,
        skipPrice: vD,
        confirmedSkipPrice: nD,
        boostChoice: ID,
        onClaim: uD,
        closePreview: yD,
        reopenPreview: SD
      } = DD;
      const {
        t: CD,
        selectedLanguage: jD
      } = (0, sD.H)(), VD = (0, lD.usePurchasesAllowed)(), [eD, bD] = (0, cD.useState)(!1), [WD, MD] = (0, cD.useState)(null), AD = (0, cD.useRef)(!1), PD = (0, cD.useRef)(!0), ND = (0, cD.useRef)(aD);
      ND.current = aD;
      const {
        tier: GD
      } = aD, tD = (0, aE.b)(ED);
      (0, cD.useEffect)((() => (PD.current = !0, () => {
        PD.current = !1
      })), []), (0, cD.useEffect)((() => {
        null === nD || AD.current || (AD.current = !0, bD(!0), (0, DE.h)(GD, nD).then((DD => {
          PD.current ? (bD(!1), MD(DD)) : null !== DD && hD.h.showMessage({
            translationKey: DD
          })
        })))
      }), [nD, GD]);
      return (0, RD.jsxs)(RD.Fragment, {
        children: [(0, RD.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === mD && (0, RD.jsx)(dD, {
            reward: ED
          }), "claimable" === mD && (0, RD.jsx)(UD.m, {
            loading: kD,
            padDefaultFocus: !0,
            onClick: () => {
              uD(ID ? "use" : void 0)
            },
            children: CD(ID ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== vD || eD) && (0, RD.jsx)(UD.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: eD,
            padDefaultFocus: !0,
            onClick: () => {
              null !== vD && (async DD => {
                yD();
                const aD = await (0, DE.e)(CD, jD.code, ED, GD, DD);
                SD(aD ? DD : null)
              })(vD)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${GD}:${vD}`
            },
            children: (0, RD.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [CD("seasonPass:skipToTier", {
                tier: GD
              }), (0, RD.jsx)("span", {
                children: "\xb7"
              }), (0, RD.jsx)(YD.f, {
                amount: null !== vD && void 0 !== vD ? vD : nD
              })]
            })
          }), !TD && VD && (0, RD.jsxs)(UD.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              yD(), (0, EE.e)(`seasonPassLocked:${tD}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: tD
            },
            children: [(0, RD.jsx)(wD.e, {}), " ", CD("homePage:getHyperRank")]
          })]
        }), "claimable" === mD && ID && (0, RD.jsxs)(JD.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: kD,
          onClick: () => {
            const DD = aD;
            uD("save").then((ED => {
              const aD = ND.current;
              ED && PD.current && aD.tier === DD.tier && aD.track === DD.track && yD()
            }))
          },
          children: [(0, RD.jsx)(pD.b, {}), CD("seasonPass:saveForLater")]
        }), null !== WD && (0, RD.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, RD.jsx)(FD.e, {
            name: "triangle-exclamation"
          }), " ", CD(WD)]
        })]
      })
    }
    var mE = aD(5351),
      kE = aD(5707);
    let TE = null;

    function vE(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      nE((0, RD.jsx)(uE, {
        reward: DD,
        rewardKey: ED,
        confirmedSkipPrice: aD
      }))
    }

    function nE(DD) {
      const ED = ID.NotificationProvider.showCustomPopup({
        body: DD
      });
      TE = ED, ED.getResult().finally((() => {
        TE === ED && (TE = null)
      }))
    }

    function sE() {
      var DD;
      null === (DD = TE) || void 0 === DD || DD.tearDownNotification()
    }
    const IE = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function uE(DD) {
      var ED;
      let {
        reward: aD,
        rewardKey: mD,
        confirmedSkipPrice: vD
      } = DD;
      const {
        t: nD,
        selectedLanguage: ID
      } = (0, sD.H)(), {
        userContext: VD
      } = (0, bD.d)(), WD = (0, SD.n)("listen"), MD = "loaded" === WD.status ? WD.view : null, AD = (0, uD.F)(aD), PD = (0, cD.useMemo)((() => null === AD ? (0, uD.y)(aD) : null), [aD, AD]), {
        tier: ND,
        track: GD
      } = mD, tD = null !== MD && ND === MD.config.tierCount, KD = null !== (ED = null === MD || void 0 === MD ? void 0 : MD.tileState(mD)) && void 0 !== ED ? ED : null, HD = (0, CD.h)((0, uD.t)(aD)), QD = (0, mE.A)(), rD = (0, cD.useMemo)((() => (0, uD.x)(aD)), [aD]), [qD, BD] = (0, cD.useState)(!1), JD = qD ? rD : null, XD = "superGemBonus" === aD.kind && "claimed" === KD ? aD.bundleSku : null, {
        bonuses: oD,
        loading: LD
      } = (0, kE.d)(null !== XD), xD = null === XD ? void 0 : oD.get(XD), lD = (null === xD || void 0 === xD ? void 0 : xD.track) === GD ? "held" : KD;
      return (0, RD.jsxs)("div", {
        className: kD()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${GD}`, {
          SeasonPassRewardPreviewFinal: tD,
          SeasonPassRewardPreviewLottery: null !== rD
        }),
        children: [(0, RD.jsx)(jD.e, {
          children: (0, uD.q)(aD, nD, ID.code)
        }), (0, RD.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, RD.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: nD("seasonPass:previewTier", {
              tier: ND
            })
          }), (0, RD.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === GD ? (0, RD.jsx)(wD.e, {}) : (0, RD.jsx)(FD.e, {
              name: "star"
            }), nD("hyper" === GD ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), tD && (0, RD.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: nD("seasonPass:finalReward")
          })]
        }), (0, RD.jsxs)("div", {
          className: kD()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== HD.src
          }),
          style: null !== HD.src ? {
            "--previewGameArt": `url("${HD.src}")`
          } : void 0,
          children: [null !== AD && (0, RD.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, RD.jsx)(eD.e, {
              profileEffect: AD,
              name: VD.getPlayerName(),
              cosmetics: VD.getPlayerCosmetics()
            })
          }), null !== PD && (0, RD.jsx)(CE, {
            outfit: PD
          }), null !== JD && (0, RD.jsx)(zD, {
            tickets: JD
          }), null === AD && null === PD && null === JD && (0, RD.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, RD.jsx)(fD.c, {
              reward: aD
            })
          })]
        }), null !== rD && (0, RD.jsx)(iD, {
          tickets: rD,
          oddsOpen: qD,
          onToggleOdds: () => {
            BD(!qD)
          }
        }), null !== MD && null !== KD && "empty" !== KD && (0, RD.jsxs)(RD.Fragment, {
          children: [!LD && null !== lD && "empty" !== lD && (0, RD.jsxs)("div", {
            className: kD()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${lD}`),
            children: [(0, RD.jsx)(FD.e, {
              name: IE[lD]
            }), yE(nD, MD, mD, lD, aD)]
          }), (0, RD.jsx)(cE, {
            reward: aD,
            rewardKey: mD,
            tileState: KD,
            claiming: "loaded" === WD.status && WD.claimingKeys.has((0, yD.w)(mD)),
            hasHyperRank: MD.state.hasHyperRank,
            skipPrice: (0, yD.q)(MD) && ("free" === GD || MD.state.hasHyperRank) ? (0, TD.l)(MD.config, MD.state.xp, ND) : null,
            confirmedSkipPrice: vD,
            boostChoice: (0, yD.t)(aD, MD, QD),
            onClaim: DD => SD.e.claim(mD, DD),
            closePreview: sE,
            reopenPreview: DD => {
              vE(aD, mD, DD)
            }
          })]
        })]
      })
    }

    function yE(DD, ED, aD, cD, mD) {
      let {
        tier: kD,
        track: TD
      } = aD;
      const vD = "hyper" === TD && !ED.state.hasHyperRank;
      switch (cD) {
        case "held":
          return "superGemBonus" === mD.kind ? DD("superGemBonuses:previewHeld", {
            bonus: mD.bonusGems.toLocaleString()
          }) : DD("seasonPass:claimed");
        case "claimed":
          return DD("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === mD.kind ? DD("superGemBonuses:previewClaimable") : DD("seasonPass:previewClaimable");
        case "needsHyper":
          return DD("seasonPass:previewNeedsHyper");
        default:
          return (0, yD.q)(ED) ? DD(vD ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: kD
          }) : DD("seasonPass:seasonOver")
      }
    }

    function SE(DD) {
      return void 0 !== DD && !((ED = DD).endsWith("_none") || ED === nD.h);
      var ED
    }

    function CE(DD) {
      let {
        outfit: ED,
        fallback: aD
      } = DD;
      const {
        userContext: mD
      } = (0, bD.d)(), kD = (0, cD.useRef)(null), {
        previewEmote: TD,
        playEmote: nD
      } = (0, WD.i)(), [sD, ID] = (0, cD.useState)(!1), uD = ED.emote, yD = SE(ED.cosmetics.cape) || SE(ED.cosmetics.back) ? vD.d.showcase.yaw : null;
      return sD && void 0 !== aD ? aD : (0, RD.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, RD.jsx)(VD.d, {
          ref: kD,
          framing: "showcase",
          forcedCosmetics: ED.cosmetics,
          turntableFromYaw: yD,
          nn: TD.id,
          emotePlaySeq: TD.seq,
          onReady: () => {
            var DD, ED;
            null === (DD = kD.current) || void 0 === DD || DD.resetCamera(), null === (ED = kD.current) || void 0 === ED || ED.setAllCosmetics(mD.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== uD && nD(uD)
          },
          onSetupFailed: () => {
            ID(!0)
          }
        })
      })
    }
  },
  40237: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      h: () => SD
    });
    aD(6159);
    var cD = aD(70),
      mD = aD(2040),
      kD = aD(5435),
      TD = aD(5972),
      vD = aD(5288),
      nD = aD(5518),
      sD = aD(6001),
      ID = aD(1435);

    function uD(DD) {
      let {
        cancel: ED
      } = DD;
      const aD = null === (0, vD.h)();
      return (0, cD.useEffect)((() => {
        aD && ED()
      }), [aD]), null
    }

    function yD(DD, ED, aD, cD, mD) {
      return (0, nD.j)(DD("seasonPass:skipTitle"), (mD => (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, ID.jsx)(sD.c, {
            reward: aD
          })
        }), (0, ID.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, ID.jsx)("b", {
            children: DD("seasonPass:skipCardTitle", {
              tier: cD
            })
          }), (0, ID.jsx)("span", {
            children: DD("seasonPass:skipCardDetail", {
              reward: (0, TD.q)(aD, DD, ED)
            })
          })]
        }), (0, ID.jsx)(uD, {
          cancel: mD
        })]
      })), mD, "seasonPassSkip")
    }
    async function SD(DD, ED) {
      const aD = await vD.e.skipToTier(DD, ED);
      return kD.premiumCurrencyWalletStore.refresh(), null === aD && (0, mD.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${DD}:${ED}`
      }), aD
    }
  },
  39753: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      f: () => TD
    });
    var cD = aD(2772),
      mD = aD(2062);
    const kD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(DD, ED) {
        DD !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = DD;
        for (const [cD, mD] of ED) this.pending.set(cD, mD);
        if (null !== this.timer) return;
        const aD = this.lastSentAt + 1100 - Date.now();
        aD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const ED = Array.from(this.pending, (DD => {
          let [ED, aD] = DD;
          return {
            La: ED,
            xa: aD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aD = ++this.sends;
        for (const {
            La: mD
          }
          of ED) this.latestSend.set(mD, aD);
        const cD = DD => {
            for (const {
                La: cD
              }
              of ED) this.latestSend.get(cD) === aD && (DD ? this.unsaved.delete(cD) : this.unsaved.set(cD, aD))
          },
          kD = this.heldWaiters;
        this.heldWaiters = [];
        const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
          vD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vD, TD]).then((DD => {
          let [ED, aD] = DD;
          return this.sendsInFlight--, ED && aD
        })), this.inFlight.then((DD => {
          for (const ED of kD) ED(DD)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(DD) {
        return [...this.unsaved.values()].some((ED => ED > DD))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function TD() {
      const DD = kD.sendCount;
      return {
        whenSaved: async () => {
          const ED = await kD.whenSaved();
          return kD.failedSince(DD) ? "failed" : ED ? "saved" : "unsaved"
        }
      }
    }

    function vD(DD, ED) {
      for (const [aD, cD] of ED) DD.setPlayerCosmetics(aD, cD);
      if (null === cD.gameBridge.latest("connectedGame").websocketUrl) kD.save(DD, ED);
      else
        for (const [aD, mD] of ED) cD.gameBridge.send("updateMyCosmetic", {
          La: aD,
          xa: mD
        })
    }
  },
  40067: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      e: () => TD,
      h: () => uD,
      l: () => sD,
      m: () => nD
    });
    var cD = aD(148);
    const mD = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      kD = {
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

    function TD(DD) {
      var ED;
      return null !== (ED = kD[DD]) && void 0 !== ED ? ED : {
        translationKey: ""
      }
    }
    const vD = {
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

    function nD(DD) {
      return mD.includes(DD)
    }

    function sD(DD) {
      var ED;
      return !0 === (null === DD || void 0 === DD || null === (ED = DD.customAttributes) || void 0 === ED ? void 0 : ED.cannotEnchant)
    }

    function ID(DD) {
      const ED = Math.sin(DD / 80),
        aD = DD => {
          if (DD <= 0) return 0;
          if (DD > 1) return 1;
          let ED = 0;
          const aD = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let cD = 0; cD < aD.length; cD++) {
            ED += (cD % 2 === 0 ? 1 : -1) * aD[cD] * Math.pow(DD, 2 + cD) / (2 + cD)
          }
          return 72 * ED
        },
        cD = .3 - .78 * ED,
        mD = .5 - .78 * ED,
        kD = .6 - .7 * ED,
        TD = .8 - .6 * ED;
      let vD = aD(cD),
        nD = aD(mD) - vD,
        sD = aD(kD) - nD - vD,
        ID = aD(TD) - sD - nD - vD;
      cD < .041 && (nD /= 1 - vD, sD /= 1 - vD, ID /= 1 - vD, vD = 0), mD < .041 && (vD /= 1 - nD, sD /= 1 - nD, ID /= 1 - nD, nD = 0), kD < .041 && (vD /= 1 - sD, nD /= 1 - sD, ID /= 1 - sD, sD = 0), TD < .041 && (vD /= 1 - ID, nD /= 1 - ID, sD /= 1 - ID, ID = 0);
      return {
        commonProb: vD,
        uncommonProb: nD,
        rareProb: sD,
        epicProb: ID,
        legendaryProb: 1 - (ID + sD + nD + vD)
      }
    }

    function uD(DD) {
      const {
        commonProb: ED,
        uncommonProb: aD,
        rareProb: cD,
        epicProb: mD,
        legendaryProb: kD
      } = ID(DD);
      return [{
        item: "Tier 1",
        weight: ED
      }, {
        item: "Tier 2",
        weight: aD
      }, {
        item: "Tier 3",
        weight: cD
      }, {
        item: "Tier 4",
        weight: mD
      }, {
        item: "Tier 5",
        weight: kD
      }]
    }

    function yD(DD, ED) {
      const {
        min: aD,
        max: mD
      } = vD[DD][ED], kD = cD.c.sampleUniformIntDistribution(aD, mD, "includeMax");
      return {
        ...ID(kD),
        level: kD
      }
    }
  },
  40260: () => {},
  40263: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);