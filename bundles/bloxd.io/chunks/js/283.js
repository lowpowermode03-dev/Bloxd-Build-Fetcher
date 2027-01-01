export const id = 283;
export const ids = [283];
export const modules = {
  40203: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => SC,
      f: () => PC,
      i: () => UC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(2132),
      gC = zC(433),
      yC = zC(4996),
      kC = zC(1598),
      GC = zC(2846),
      vC = zC(1992),
      pC = zC(2955),
      nC = zC(4113),
      MC = zC(4187),
      NC = zC(5574),
      iC = zC(4891),
      tC = zC(5828),
      JC = zC(6257),
      fC = zC(1449);

    function UC(CC, FC) {
      (0, GC.usePurchasesAllowed)(), (0, tC.j)();
      const zC = FC && (0, cC.i)(gC.f.id, Date.now());
      return (0, iC.l)() && (!CC || zC)
    }

    function SC(CC) {
      let {
        waitingCount: FC,
        hasHyperRank: zC,
        accruing: IC
      } = CC;
      const {
        t: GC
      } = (0, kC.D)(), nC = UC(zC, IC), iC = IC && (0, cC.i)(gC.f.id, Date.now()), tC = (0, JC.h)(nC && iC);
      if (!nC) return null;
      const SC = () => {
          (0, NC.b)({
            productId: yC.q.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        WC = wC()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: tC
        });
      return zC ? (0, fC.jsxs)("div", {
        className: WC,
        children: [(0, fC.jsxs)(vC.z, {
          className: "SeasonPassHyperUpsellButton",
          onClick: SC,
          children: [MC.e, " ", GC("homePage:giftHyperRank")]
        }), tC && (0, fC.jsx)(JC.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, fC.jsxs)("div", {
        className: WC,
        children: [FC > 0 && (0, fC.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === FC ? GC("seasonPass:hyperRewardWaiting") : GC("seasonPass:hyperRewardsWaiting", {
            count: FC
          })
        }), (0, fC.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, fC.jsxs)(vC.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              PC("seasonPass")
            },
            children: [(0, fC.jsx)(pC.c, {}), " ", GC("homePage:getHyperRank")]
          }), FC > 0 && (0, fC.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: FC
          })]
        }), iC && (0, fC.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, fC.jsxs)(vC.bb, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: GC("homePage:giftHyperRank"),
            onClick: SC,
            children: [MC.e, tC ? (0, fC.jsxs)(fC.Fragment, {
              children: [(0, fC.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", GC("homePage:giftHyperRank")]
              }), (0, fC.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", GC("general:gift")]
              })]
            }) : (0, fC.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", GC("general:gift")]
            })]
          }), tC && (0, fC.jsx)(JC.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function PC(CC) {
      (0, cC.i)(gC.f.id, Date.now()) ? (0, NC.b)({
        productId: yC.q.id,
        start: "me",
        source: CC
      }) : (0, nC.o)({
        mode: "self",
        source: CC,
        openItem: "superRank"
      })
    }
  },
  40193: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tF,
      h: () => pF,
      i: () => vF,
      m: () => GF
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(5453),
      yC = zC(3857),
      kC = zC(450);
    var GC = zC(1598),
      vC = zC(1874),
      pC = zC(6063),
      nC = zC(5410),
      MC = zC(5406),
      NC = zC(6104),
      iC = zC(1918),
      tC = zC(1692),
      JC = zC(3846),
      fC = zC(5848),
      UC = zC(1473),
      SC = zC(5858),
      PC = zC(2955);
    const WC = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var VC = zC(40048);
    const aC = 10,
      HC = 20,
      RC = 45,
      OC = 60,
      bC = 80,
      xC = {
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
          enchantAtLevel: aC
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: aC
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: aC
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
          enchantAtLevel: HC
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: HC
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: HC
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
          enchantAtLevel: RC
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: RC
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: RC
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
          enchantAtLevel: OC
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: OC
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: OC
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
          enchantAtLevel: bC
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: bC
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
          enchantAtLevel: bC
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: bC
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: bC
        }]
      };

    function ZC(CC) {
      const FC = xC[CC];
      return FC.map((CC => ({
        loot: CC,
        probability: 1 / FC.length
      })))
    }

    function EC(CC) {
      const {
        enchantAtLevel: FC
      } = xC[CC].find((CC => void 0 !== CC.enchantAtLevel));
      return (0, VC.h)(FC).flatMap((CC => {
        let {
          item: FC,
          weight: zC
        } = CC;
        return zC > 0 ? [{
          levels: WC[FC],
          probability: zC
        }] : []
      }))
    }
    var QC = zC(5872),
      DC = zC(1623),
      uC = zC(8003),
      qC = zC(3168),
      dC = zC(1449);
    const hC = new Intl.NumberFormat(DC.c.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function TC(CC) {
      return CC > 0 && CC < .001 ? `<${hC.format(.001)}` : hC.format(CC)
    }

    function BC(CC) {
      let {
        open: FC,
        onToggle: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, dC.jsx)(qC.b, {
        className: "ItemOddsToggle",
        onClick: zC,
        children: IC(FC ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const XC = (0, IC.memo)((function(CC) {
      let {
        note: FC,
        groups: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = (0, uC.c)();
      return (0, dC.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": IC("itemOdds:title"),
        tabIndex: 0,
        children: [(0, dC.jsx)("p", {
          className: "ItemOddsNote",
          children: FC
        }), (wC ? zC : zC.slice(0, 1)).map((CC => (0, dC.jsxs)("section", {
          children: [(0, dC.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, dC.jsx)(QC.b, {
              tier: CC.rarity
            })
          }), void 0 !== CC.note && (0, dC.jsx)("p", {
            className: "ItemOddsNote",
            children: CC.note
          }), (0, dC.jsx)("ul", {
            className: "ItemOddsItems",
            children: CC.items.map(((CC, FC) => {
              let {
                name: zC,
                probability: IC
              } = CC;
              return (0, dC.jsxs)("li", {
                children: [(0, dC.jsx)("span", {
                  children: zC
                }), (0, dC.jsx)("span", {
                  className: "ItemOddsChance",
                  children: TC(IC)
                })]
              }, FC)
            }))
          })]
        }, CC.rarity)))]
      })
    }));

    function mC(CC) {
      let {
        tickets: FC,
        oddsOpen: zC,
        onToggleOdds: IC
      } = CC;
      return (0, dC.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, dC.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: FC.map((CC => {
            let [FC, zC] = CC;
            return (0, dC.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [zC, " ", (0, dC.jsx)(QC.b, {
                tier: FC
              })]
            }, FC)
          }))
        }), (0, dC.jsx)(BC, {
          open: zC,
          onToggle: IC
        })]
      })
    }

    function LC(CC) {
      let {
        tickets: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), wC = (0, IC.useMemo)((() => FC.map((CC => {
        let [FC] = CC;
        const IC = EC(FC).map((CC => {
          let {
            levels: FC,
            probability: zC
          } = CC;
          return `${FC}\xa0(${TC(zC)})`
        }));
        return {
          rarity: FC,
          note: zC("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: IC.join(", ")
          }),
          items: ZC(FC).map((CC => {
            let {
              loot: {
                item: FC,
                amount: IC,
                enchantAtLevel: wC
              },
              probability: cC
            } = CC;
            const gC = void 0 === wC ? FC : zC("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: FC
            });
            return {
              name: 1 === IC ? gC : zC("seasonPassCurrencies:smpLotteryItemAmount", {
                item: gC,
                amount: IC
              }),
              probability: cC
            }
          }))
        }
      }))), [FC, zC]);
      return (0, dC.jsx)(XC, {
        note: zC("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: wC
      })
    }
    var lC = zC(6091),
      eC = zC(2846),
      sC = zC(2251),
      jC = zC(5043),
      KC = zC(1992),
      YC = zC(7492),
      rC = zC(39703),
      AC = zC(5466),
      oC = zC(4841);

    function CF(CC) {
      let {
        reward: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        userContext: IC
      } = (0, UC.d)(), wC = (0, oC.e)(), cC = IC.getOwnedCosmeticPacks(), gC = (0, pC.A)(FC);
      if ("cosmetic" !== FC.kind || null === FC.pack || !cC.includes(FC.pack) || null === gC) return null;
      const yC = FF(IC, cC, gC);
      if (null === yC) return null;
      const kC = 0 === yC.length;
      return (0, dC.jsxs)(KC.h, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: kC,
        onClick: () => {
          (0, rC.b)(IC, yC), wC()
        },
        children: [kC && (0, dC.jsx)(iC.d, {
          name: "check"
        }), zC(kC ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function FF(CC, FC, zC) {
      return 0 === Object.keys(zC.cosmetics).length ? null === zC.emote ? null : (0, AC.y)(CC).includes(zC.emote) ? [] : [
        ["emote", (0, AC.i)(CC, zC.emote)]
      ] : (0, AC.u)(CC, zC.cosmetics, FC)
    }
    var zF = zC(40199),
      IF = zC(40203),
      wF = zC(6095);

    function cF(CC) {
      let {
        reward: FC,
        rewardKey: zC,
        tileState: wC,
        claiming: cC,
        hasHyperRank: gC,
        skipPrice: yC,
        confirmedSkipPrice: kC,
        boostChoice: vC,
        onClaim: pC,
        closePreview: nC,
        reopenPreview: MC
      } = CC;
      const {
        t: NC,
        selectedLanguage: tC
      } = (0, GC.D)(), JC = (0, eC.usePurchasesAllowed)(), [fC, UC] = (0, IC.useState)(!1), [SC, WC] = (0, IC.useState)(null), VC = (0, IC.useRef)(!1), aC = (0, IC.useRef)(!0), HC = (0, IC.useRef)(zC);
      HC.current = zC;
      const {
        tier: RC
      } = zC, OC = (0, wF.b)(FC);
      (0, IC.useEffect)((() => (aC.current = !0, () => {
        aC.current = !1
      })), []), (0, IC.useEffect)((() => {
        null === kC || VC.current || (VC.current = !0, UC(!0), (0, zF.g)(RC, kC).then((CC => {
          aC.current ? (UC(!1), WC(CC)) : null !== CC && sC.f.showMessage({
            translationKey: CC
          })
        })))
      }), [kC, RC]);
      const bC = async CC => {
        nC();
        const zC = await (0, zF.e)(NC, tC.code, FC, RC, CC);
        MC(zC ? CC : null)
      };
      return (0, dC.jsxs)(dC.Fragment, {
        children: [(0, dC.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === wC && (0, dC.jsx)(CF, {
            reward: FC
          }), "claimable" === wC && (0, dC.jsx)(KC.q, {
            loading: cC,
            padDefaultFocus: !0,
            onClick: () => {
              pC(vC ? "use" : void 0)
            },
            children: NC(vC ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== yC || fC) && (0, dC.jsx)(KC.q, {
            className: "SeasonPassRewardPreviewSkip",
            loading: fC,
            padDefaultFocus: !0,
            onClick: () => {
              null !== yC && bC(yC)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${RC}:${yC}`
            },
            children: (0, dC.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [NC("seasonPass:skipToTier", {
                tier: RC
              }), (0, dC.jsx)("span", {
                children: "\xb7"
              }), (0, dC.jsx)(jC.g, {
                amount: null !== yC && void 0 !== yC ? yC : kC
              })]
            })
          }), !gC && JC && (0, dC.jsxs)(KC.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              nC(), (0, IF.f)(`seasonPassLocked:${OC}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: OC
            },
            children: [(0, dC.jsx)(PC.c, {}), " ", NC("homePage:getHyperRank")]
          })]
        }), "claimable" === wC && vC && (0, dC.jsxs)(qC.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: cC,
          onClick: () => {
            const CC = zC;
            pC("save").then((FC => {
              const zC = HC.current;
              FC && aC.current && zC.tier === CC.tier && zC.track === CC.track && nC()
            }))
          },
          children: [(0, dC.jsx)(YC.c, {}), NC("seasonPass:saveForLater")]
        }), null !== SC && (0, dC.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, dC.jsx)(iC.d, {
            name: "triangle-exclamation"
          }), " ", NC(SC)]
        })]
      })
    }
    var gF = zC(5459),
      yF = zC(5802);
    let kF = null;

    function GF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      vF((0, dC.jsx)(MF, {
        reward: CC,
        rewardKey: FC,
        confirmedSkipPrice: zC
      }))
    }

    function vF(CC) {
      const FC = vC.NotificationProvider.showCustomPopup({
        body: CC
      });
      kF = FC, FC.getResult().finally((() => {
        kF === FC && (kF = null)
      }))
    }

    function pF() {
      var CC;
      null === (CC = kF) || void 0 === CC || CC.tearDownNotification()
    }
    const nF = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function MF(CC) {
      var FC;
      let {
        reward: zC,
        rewardKey: wC,
        confirmedSkipPrice: yC
      } = CC;
      const {
        t: kC,
        selectedLanguage: vC
      } = (0, GC.D)(), {
        userContext: JC
      } = (0, UC.d)(), SC = (0, MC.i)("listen"), WC = "loaded" === SC.status ? SC.view : null, VC = (0, pC.G)(zC), aC = (0, IC.useMemo)((() => null === VC ? (0, pC.A)(zC) : null), [zC, VC]), {
        tier: HC,
        track: RC
      } = wC, OC = null !== WC && HC === WC.config.tierCount, bC = null !== (FC = null === WC || void 0 === WC ? void 0 : WC.tileState(wC)) && void 0 !== FC ? FC : null, xC = (0, NC.e)((0, pC.u)(zC)), ZC = (0, gF.y)(), EC = (0, IC.useMemo)((() => (0, pC.z)(zC)), [zC]), [QC, DC] = (0, IC.useState)(!1), uC = QC ? EC : null, qC = "superGemBonus" === zC.kind && "claimed" === bC ? zC.bundleSku : null, {
        bonuses: hC,
        loading: TC
      } = (0, yF.c)(null !== qC), BC = null === qC ? void 0 : hC.get(qC), XC = (null === BC || void 0 === BC ? void 0 : BC.track) === RC ? "held" : bC;
      return (0, dC.jsxs)("div", {
        className: cC()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${RC}`, {
          SeasonPassRewardPreviewFinal: OC,
          SeasonPassRewardPreviewLottery: null !== EC
        }),
        children: [(0, dC.jsx)(tC.c, {
          children: (0, pC.s)(zC, kC, vC.code)
        }), (0, dC.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dC.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: kC("seasonPass:previewTier", {
              tier: HC
            })
          }), (0, dC.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === RC ? (0, dC.jsx)(PC.c, {}) : (0, dC.jsx)(iC.d, {
              name: "star"
            }), kC("hyper" === RC ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), OC && (0, dC.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: kC("seasonPass:finalReward")
          })]
        }), (0, dC.jsxs)("div", {
          className: cC()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== xC.src
          }),
          style: null !== xC.src ? {
            "--previewGameArt": `url("${xC.src}")`
          } : void 0,
          children: [null !== VC && (0, dC.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, dC.jsx)(fC.d, {
              profileEffect: VC,
              name: JC.getPlayerName(),
              cosmetics: JC.getPlayerCosmetics()
            })
          }), null !== aC && (0, dC.jsx)(tF, {
            outfit: aC
          }), null !== uC && (0, dC.jsx)(LC, {
            tickets: uC
          }), null === VC && null === aC && null === uC && (0, dC.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dC.jsx)(lC.e, {
              reward: zC
            })
          })]
        }), null !== EC && (0, dC.jsx)(mC, {
          tickets: EC,
          oddsOpen: QC,
          onToggleOdds: () => {
            DC(!QC)
          }
        }), null !== WC && null !== bC && "empty" !== bC && (0, dC.jsxs)(dC.Fragment, {
          children: [!TC && null !== XC && "empty" !== XC && (0, dC.jsxs)("div", {
            className: cC()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${XC}`),
            children: [(0, dC.jsx)(iC.d, {
              name: nF[XC]
            }), NF(kC, WC, wC, XC, zC)]
          }), (0, dC.jsx)(cF, {
            reward: zC,
            rewardKey: wC,
            tileState: bC,
            claiming: "loaded" === SC.status && SC.claimingKeys.has((0, nC.u)(wC)),
            hasHyperRank: WC.state.hasHyperRank,
            skipPrice: (0, nC.r)(WC) && ("free" === RC || WC.state.hasHyperRank) ? (0, gC.i)(WC.config, WC.state.xp, HC) : null,
            confirmedSkipPrice: yC,
            boostChoice: (0, nC.s)(zC, WC, ZC),
            onClaim: CC => MC.c.claim(wC, CC),
            closePreview: pF,
            reopenPreview: CC => {
              GF(zC, wC, CC)
            }
          })]
        })]
      })
    }

    function NF(CC, FC, zC, IC, wC) {
      let {
        tier: cC,
        track: gC
      } = zC;
      const yC = "hyper" === gC && !FC.state.hasHyperRank;
      switch (IC) {
        case "held":
          return "superGemBonus" === wC.kind ? CC("superGemBonuses:previewHeld", {
            bonus: wC.bonusGems.toLocaleString()
          }) : CC("seasonPass:claimed");
        case "claimed":
          return CC("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === wC.kind ? CC("superGemBonuses:previewClaimable") : CC("seasonPass:previewClaimable");
        case "needsHyper":
          return CC("seasonPass:previewNeedsHyper");
        default:
          return (0, nC.r)(FC) ? CC(yC ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: cC
          }) : CC("seasonPass:seasonOver")
      }
    }

    function iF(CC) {
      return void 0 !== CC && !((FC = CC).endsWith("_none") || FC === kC.e);
      var FC
    }

    function tF(CC) {
      let {
        outfit: FC,
        fallback: zC
      } = CC;
      const {
        userContext: wC
      } = (0, UC.d)(), cC = (0, IC.useRef)(null), {
        previewEmote: gC,
        playEmote: kC
      } = (0, SC.e)(), [GC, vC] = (0, IC.useState)(!1), pC = FC.emote, nC = iF(FC.cosmetics.cape) || iF(FC.cosmetics.back) ? yC.c.showcase.yaw : null;
      return GC && void 0 !== zC ? zC : (0, dC.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, dC.jsx)(JC.e, {
          ref: cC,
          framing: "showcase",
          forcedCosmetics: FC.cosmetics,
          turntableFromYaw: nC,
          Wk: gC.id,
          emotePlaySeq: gC.seq,
          onReady: () => {
            var CC, FC;
            null === (CC = cC.current) || void 0 === CC || CC.resetCamera(), null === (FC = cC.current) || void 0 === FC || FC.setAllCosmetics(wC.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== pC && kC(pC)
          },
          onSetupFailed: () => {
            vC(!0)
          }
        })
      })
    }
  },
  40199: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => nC,
      g: () => MC
    });
    zC(6259);
    var IC = zC(81),
      wC = zC(2028),
      cC = zC(5539),
      gC = zC(6063),
      yC = zC(5406),
      kC = zC(5633),
      GC = zC(6091),
      vC = zC(1449);

    function pC(CC) {
      let {
        cancel: FC
      } = CC;
      const zC = null === (0, yC.e)();
      return (0, IC.useEffect)((() => {
        zC && FC()
      }), [zC]), null
    }

    function nC(CC, FC, zC, IC, wC) {
      return (0, kC.k)(CC("seasonPass:skipTitle"), (wC => (0, vC.jsxs)(vC.Fragment, {
        children: [(0, vC.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, vC.jsx)(GC.e, {
            reward: zC
          })
        }), (0, vC.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, vC.jsx)("b", {
            children: CC("seasonPass:skipCardTitle", {
              tier: IC
            })
          }), (0, vC.jsx)("span", {
            children: CC("seasonPass:skipCardDetail", {
              reward: (0, gC.s)(zC, CC, FC)
            })
          })]
        }), (0, vC.jsx)(pC, {
          cancel: wC
        })]
      })), wC, "seasonPassSkip")
    }
    async function MC(CC, FC) {
      const zC = await yC.c.skipToTier(CC, FC);
      return cC.premiumCurrencyWalletStore.refresh(), null === zC && (0, wC.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${CC}:${FC}`
      }), zC
    }
  },
  39703: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      f: () => gC
    });
    var IC = zC(2744),
      wC = zC(2052);
    const cC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(CC, FC) {
        CC !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = CC;
        for (const [IC, wC] of FC) this.pending.set(IC, wC);
        if (null !== this.timer) return;
        const zC = this.lastSentAt + 1100 - Date.now();
        zC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), zC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const FC = Array.from(this.pending, (CC => {
          let [FC, zC] = CC;
          return {
            Pc: FC,
            Wc: zC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const zC = ++this.sends;
        for (const {
            Pc: wC
          }
          of FC) this.latestSend.set(wC, zC);
        const IC = CC => {
            for (const {
                Pc: IC
              }
              of FC) this.latestSend.get(IC) === zC && (CC ? this.unsaved.delete(IC) : this.unsaved.set(IC, zC))
          },
          cC = this.heldWaiters;
        this.heldWaiters = [];
        const gC = wC.d.updateCosmetics(CC, FC).then((() => (IC(!0), !0)), (CC => (console.error("Failed to update cosmetics", CC), IC(!1), !1))),
          yC = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yC, gC]).then((CC => {
          let [FC, zC] = CC;
          return this.sendsInFlight--, FC && zC
        })), this.inFlight.then((CC => {
          for (const FC of cC) FC(CC)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(CC) {
        return [...this.unsaved.values()].some((FC => FC > CC))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((CC => {
          this.heldWaiters.push(CC)
        }))
      }
    };

    function gC() {
      const CC = cC.sendCount;
      return {
        whenSaved: async () => {
          const FC = await cC.whenSaved();
          return cC.failedSince(CC) ? "failed" : FC ? "saved" : "unsaved"
        }
      }
    }

    function yC(CC, FC) {
      for (const [zC, IC] of FC) CC.setPlayerCosmetics(zC, IC);
      if (null === IC.gameBridge.latest("connectedGame").websocketUrl) cC.save(CC, FC);
      else
        for (const [zC, wC] of FC) IC.gameBridge.send("updateMyCosmetic", {
          Pc: zC,
          Wc: wC
        })
    }
  },
  40048: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      e: () => gC,
      h: () => pC,
      l: () => GC,
      o: () => kC
    });
    var IC = zC(169);
    const wC = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      cC = {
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

    function gC(CC) {
      var FC;
      return null !== (FC = cC[CC]) && void 0 !== FC ? FC : {
        translationKey: ""
      }
    }
    const yC = {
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

    function kC(CC) {
      return wC.includes(CC)
    }

    function GC(CC) {
      var FC;
      return !0 === (null === CC || void 0 === CC || null === (FC = CC.customAttributes) || void 0 === FC ? void 0 : FC.cannotEnchant)
    }

    function vC(CC) {
      const FC = Math.sin(CC / 80),
        zC = CC => {
          if (CC <= 0) return 0;
          if (CC > 1) return 1;
          let FC = 0;
          const zC = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let IC = 0; IC < zC.length; IC++) {
            FC += (IC % 2 === 0 ? 1 : -1) * zC[IC] * Math.pow(CC, 2 + IC) / (2 + IC)
          }
          return 72 * FC
        },
        IC = .3 - .78 * FC,
        wC = .5 - .78 * FC,
        cC = .6 - .7 * FC,
        gC = .8 - .6 * FC;
      let yC = zC(IC),
        kC = zC(wC) - yC,
        GC = zC(cC) - kC - yC,
        vC = zC(gC) - GC - kC - yC;
      IC < .041 && (kC /= 1 - yC, GC /= 1 - yC, vC /= 1 - yC, yC = 0), wC < .041 && (yC /= 1 - kC, GC /= 1 - kC, vC /= 1 - kC, kC = 0), cC < .041 && (yC /= 1 - GC, kC /= 1 - GC, vC /= 1 - GC, GC = 0), gC < .041 && (yC /= 1 - vC, kC /= 1 - vC, GC /= 1 - vC, vC = 0);
      return {
        commonProb: yC,
        uncommonProb: kC,
        rareProb: GC,
        epicProb: vC,
        legendaryProb: 1 - (vC + GC + kC + yC)
      }
    }

    function pC(CC) {
      const {
        commonProb: FC,
        uncommonProb: zC,
        rareProb: IC,
        epicProb: wC,
        legendaryProb: cC
      } = vC(CC);
      return [{
        item: "Tier 1",
        weight: FC
      }, {
        item: "Tier 2",
        weight: zC
      }, {
        item: "Tier 3",
        weight: IC
      }, {
        item: "Tier 4",
        weight: wC
      }, {
        item: "Tier 5",
        weight: cC
      }]
    }

    function nC(CC, FC) {
      const {
        min: zC,
        max: wC
      } = yC[CC][FC], cC = IC.e.sampleUniformIntDistribution(zC, wC, "includeMax");
      return {
        ...vC(cC),
        level: cC
      }
    }
  },
  40216: () => {},
  40219: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);