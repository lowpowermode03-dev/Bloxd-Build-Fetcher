export const id = 280;
export const ids = [280];
export const modules = {
  40217: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => pm,
      f: () => Mm,
      h: () => sm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(2068),
      Dm = Um(436),
      Bm = Um(4859),
      Pm = Um(1471),
      Lm = Um(2803),
      Fm = Um(1946),
      hm = Um(2923),
      bm = Um(4052),
      am = Um(4119),
      km = Um(5383),
      Rm = Um(4771),
      lm = Um(5610),
      Im = Um(6038),
      Nm = Um(1361);

    function sm(mm, Hm) {
      (0, Lm.usePurchasesAllowed)(), (0, lm.i)();
      const Um = Hm && (0, Am.h)(Dm.d.id, Date.now());
      return (0, Rm.m)() && (!mm || Um)
    }

    function pm(mm) {
      let {
        waitingCount: Hm,
        hasHyperRank: Um,
        accruing: dm
      } = mm;
      const {
        t: Lm
      } = (0, Pm.I)(), bm = sm(Um, dm), Rm = dm && (0, Am.h)(Dm.d.id, Date.now()), lm = (0, Im.d)(bm && Rm);
      if (!bm) return null;
      const pm = () => {
          (0, km.b)({
            productId: Bm.f.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Km = xm()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: lm
        });
      return Um ? (0, Nm.jsxs)("div", {
        className: Km,
        children: [(0, Nm.jsxs)(Fm.o, {
          className: "SeasonPassHyperUpsellButton",
          onClick: pm,
          children: [am.e, " ", Lm("homePage:giftHyperRank")]
        }), lm && (0, Nm.jsx)(Im.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Nm.jsxs)("div", {
        className: Km,
        children: [Hm > 0 && (0, Nm.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Hm ? Lm("seasonPass:hyperRewardWaiting") : Lm("seasonPass:hyperRewardsWaiting", {
            count: Hm
          })
        }), (0, Nm.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Nm.jsxs)(Fm.o, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Mm("seasonPass")
            },
            children: [(0, Nm.jsx)(hm.b, {}), " ", Lm("homePage:getHyperRank")]
          }), Hm > 0 && (0, Nm.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Hm
          })]
        }), Rm && (0, Nm.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Nm.jsxs)(Fm.X, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Lm("homePage:giftHyperRank"),
            onClick: pm,
            children: [am.e, lm ? (0, Nm.jsxs)(Nm.Fragment, {
              children: [(0, Nm.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Lm("homePage:giftHyperRank")]
              }), (0, Nm.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Lm("general:gift")]
              })]
            }) : (0, Nm.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Lm("general:gift")]
            })]
          }), lm && (0, Nm.jsx)(Im.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Mm(mm) {
      (0, Am.h)(Dm.d.id, Date.now()) ? (0, km.b)({
        productId: Bm.f.id,
        start: "me",
        source: mm
      }) : (0, bm.r)({
        mode: "self",
        source: mm,
        openItem: "superRank"
      })
    }
  },
  40207: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => RH,
      f: () => FH,
      i: () => LH,
      k: () => PH
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(5261),
      Bm = Um(3784),
      Pm = Um(451);
    var Lm = Um(1471),
      Fm = Um(1814),
      hm = Um(5846),
      bm = Um(5226),
      am = Um(5218),
      km = Um(5891),
      Rm = Um(1844),
      lm = Um(1585),
      Im = Um(3772),
      Nm = Um(5635),
      sm = Um(1376),
      pm = Um(5648),
      Mm = Um(2923);
    const Km = {
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
      "Tier 4": 4,
      "Tier 5": 5
    };
    var Qm = Um(40021);
    const qm = 10,
      cm = 20,
      Xm = 45,
      tm = 60,
      jm = 80,
      Zm = {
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
          enchantAtLevel: qm
        }, {
          item: "Iron Chestplate",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Leggings",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Boots",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Gauntlets",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Spiked Boots",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Pickaxe",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Axe",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Spade",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Sword",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Hoe",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Bow",
          amount: 1,
          enchantAtLevel: qm
        }, {
          item: "Iron Crossbow",
          amount: 1,
          enchantAtLevel: qm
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
          enchantAtLevel: cm
        }, {
          item: "Gold Chestplate",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Leggings",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Boots",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Gauntlets",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Pickaxe",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Axe",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Spade",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Sword",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Hoe",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Bow",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Gold Crossbow",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Iron Spear",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Iron Dagger",
          amount: 1,
          enchantAtLevel: cm
        }, {
          item: "Iron Whip",
          amount: 1,
          enchantAtLevel: cm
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
          enchantAtLevel: Xm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Gold Spear",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Gold Dagger",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Gold Mace",
          amount: 1,
          enchantAtLevel: Xm
        }, {
          item: "Gold Whip",
          amount: 1,
          enchantAtLevel: Xm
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
          enchantAtLevel: tm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Pickaxe",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Axe",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Spade",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Sword",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Hoe",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Bow",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Crossbow",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Spear",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Dagger",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Mace",
          amount: 1,
          enchantAtLevel: tm
        }, {
          item: "Diamond Whip",
          amount: 1,
          enchantAtLevel: tm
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
          enchantAtLevel: jm
        }, {
          item: "Diamond Chestplate",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Diamond Leggings",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Diamond Boots",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Diamond Gauntlets",
          amount: 1,
          enchantAtLevel: jm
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
          enchantAtLevel: jm
        }, {
          item: "Moonstone Axe",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Moonstone Spear",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Moonstone Dagger",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Moonstone Mace",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Moonstone Whip",
          amount: 1,
          enchantAtLevel: jm
        }, {
          item: "Knight Sword",
          amount: 1,
          enchantAtLevel: jm
        }]
      };

    function Cm(mm) {
      const Hm = Zm[mm];
      return Hm.map((mm => ({
        loot: mm,
        probability: 1 / Hm.length
      })))
    }
    var nm = Um(5667),
      om = Um(1511),
      zm = Um(7834),
      Jm = Um(3097),
      um = Um(1361);
    const Tm = new Intl.NumberFormat(om.d.ENGLISH, {
      style: "percent",
      maximumFractionDigits: 1
    });

    function em(mm) {
      return mm > 0 && mm < .001 ? `<${Tm.format(.001)}` : Tm.format(mm)
    }

    function Sm(mm) {
      let {
        open: Hm,
        onToggle: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, um.jsx)(Jm.b, {
        className: "ItemOddsToggle",
        onClick: Um,
        children: dm(Hm ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
      })
    }
    const rm = (0, dm.memo)((function(mm) {
      let {
        note: Hm,
        groups: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = (0, zm.e)();
      return (0, um.jsxs)("div", {
        className: "ItemOdds",
        role: "region",
        "aria-label": dm("itemOdds:title"),
        tabIndex: 0,
        children: [(0, um.jsx)("p", {
          className: "ItemOddsNote",
          children: Hm
        }), (xm ? Um : Um.slice(0, 1)).map((mm => (0, um.jsxs)("section", {
          children: [(0, um.jsx)("h3", {
            className: "ItemOddsRarity",
            children: (0, um.jsx)(nm.e, {
              tier: mm.rarity
            })
          }), void 0 !== mm.note && (0, um.jsx)("p", {
            className: "ItemOddsNote",
            children: mm.note
          }), (0, um.jsx)("ul", {
            className: "ItemOddsItems",
            children: mm.items.map(((mm, Hm) => {
              let {
                name: Um,
                probability: dm
              } = mm;
              return (0, um.jsxs)("li", {
                children: [(0, um.jsx)("span", {
                  children: Um
                }), (0, um.jsx)("span", {
                  className: "ItemOddsChance",
                  children: em(dm)
                })]
              }, Hm)
            }))
          })]
        }, mm.rarity)))]
      })
    }));

    function gm(mm) {
      let {
        tickets: Hm,
        oddsOpen: Um,
        onToggleOdds: dm
      } = mm;
      return (0, um.jsxs)("div", {
        className: "SeasonPassLotteryTickets",
        children: [(0, um.jsx)("div", {
          className: "SeasonPassLotteryTicketCounts",
          children: Hm.map((mm => {
            let [Hm, Um] = mm;
            return (0, um.jsxs)("span", {
              className: "SeasonPassLotteryTicketCount SmallTextBold",
              children: [Um, " ", (0, um.jsx)(nm.e, {
                tier: Hm
              })]
            }, Hm)
          }))
        }), (0, um.jsx)(Sm, {
          open: Um,
          onToggle: dm
        })]
      })
    }

    function ym(mm) {
      let {
        tickets: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), xm = (0, dm.useMemo)((() => Hm.map((mm => {
        let [Hm] = mm;
        const dm = function(mm) {
          const {
            enchantAtLevel: Hm
          } = Zm[mm].find((mm => void 0 !== mm.enchantAtLevel));
          return (0, Qm.j)(Hm).flatMap((mm => {
            let {
              item: Hm,
              weight: Um
            } = mm;
            return Um > 0 ? [{
              levels: Km[Hm],
              probability: Um
            }] : []
          }))
        }(Hm).map((mm => {
          let {
            levels: Hm,
            probability: Um
          } = mm;
          return `${Hm}\xa0(${em(Um)})`
        }));
        return {
          rarity: Hm,
          note: Um("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
            odds: dm.join(", ")
          }),
          items: Cm(Hm).map((mm => {
            let {
              loot: {
                item: Hm,
                amount: dm,
                enchantAtLevel: xm
              },
              probability: Am
            } = mm;
            const Dm = void 0 === xm ? Hm : Um("seasonPassCurrencies:smpLotteryEnchantedItem", {
              item: Hm
            });
            return {
              name: 1 === dm ? Dm : Um("seasonPassCurrencies:smpLotteryItemAmount", {
                item: Dm,
                amount: dm
              }),
              probability: Am
            }
          }))
        }
      }))), [Hm, Um]);
      return (0, um.jsx)(rm, {
        note: Um("seasonPassCurrencies:smpLotteryOddsNote"),
        groups: xm
      })
    }
    var Em = Um(5878),
      Vm = Um(2803),
      Wm = Um(2202),
      Om = Um(4911),
      fm = Um(1946),
      Gm = Um(7291),
      wm = Um(39739),
      Ym = Um(5273),
      im = Um(4741);

    function mH(mm) {
      let {
        reward: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        userContext: dm
      } = (0, sm.e)(), xm = (0, im.e)(), Am = dm.getOwnedCosmeticPacks(), Dm = (0, hm.z)(Hm);
      if ("cosmetic" !== Hm.kind || null === Hm.pack || !Am.includes(Hm.pack) || null === Dm) return null;
      const Bm = function(mm, Hm, Um) {
        if (0 === Object.keys(Um.cosmetics).length) return null === Um.emote ? null : (0, Ym.A)(mm).includes(Um.emote) ? [] : [
          ["emote", (0, Ym.n)(mm, Um.emote)]
        ];
        return (0, Ym.w)(mm, Um.cosmetics, Hm)
      }(dm, Am, Dm);
      if (null === Bm) return null;
      const Pm = 0 === Bm.length;
      return (0, um.jsxs)(fm.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Pm,
        onClick: () => {
          (0, wm.b)(dm, Bm), xm()
        },
        children: [Pm && (0, um.jsx)(Rm.d, {
          name: "check"
        }), Um(Pm ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var HH = Um(40214),
      UH = Um(40217),
      dH = Um(5884);

    function xH(mm) {
      let {
        reward: Hm,
        rewardKey: Um,
        tileState: xm,
        claiming: Am,
        hasHyperRank: Dm,
        skipPrice: Bm,
        confirmedSkipPrice: Pm,
        boostChoice: Fm,
        onClaim: hm,
        closePreview: bm,
        reopenPreview: am
      } = mm;
      const {
        t: km,
        selectedLanguage: lm
      } = (0, Lm.I)(), Im = (0, Vm.usePurchasesAllowed)(), [Nm, sm] = (0, dm.useState)(!1), [pm, Km] = (0, dm.useState)(null), Qm = (0, dm.useRef)(!1), qm = (0, dm.useRef)(!0), cm = (0, dm.useRef)(Um);
      cm.current = Um;
      const {
        tier: Xm
      } = Um, tm = (0, dH.c)(Hm);
      (0, dm.useEffect)((() => (qm.current = !0, () => {
        qm.current = !1
      })), []), (0, dm.useEffect)((() => {
        null === Pm || Qm.current || (Qm.current = !0, sm(!0), (0, HH.h)(Xm, Pm).then((mm => {
          qm.current ? (sm(!1), Km(mm)) : null !== mm && Wm.h.showMessage({
            translationKey: mm
          })
        })))
      }), [Pm, Xm]);
      return (0, um.jsxs)(um.Fragment, {
        children: [(0, um.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === xm && (0, um.jsx)(mH, {
            reward: Hm
          }), "claimable" === xm && (0, um.jsx)(fm.h, {
            loading: Am,
            padDefaultFocus: !0,
            onClick: () => {
              hm(Fm ? "use" : void 0)
            },
            children: km(Fm ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Bm || Nm) && (0, um.jsx)(fm.h, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Nm,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Bm && (async mm => {
                bm();
                const Um = await (0, HH.e)(km, lm.code, Hm, Xm, mm);
                am(Um ? mm : null)
              })(Bm)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Xm}:${Bm}`
            },
            children: (0, um.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [km("seasonPass:skipToTier", {
                tier: Xm
              }), (0, um.jsx)("span", {
                children: "\xb7"
              }), (0, um.jsx)(Om.d, {
                amount: null !== Bm && void 0 !== Bm ? Bm : Pm
              })]
            })
          }), !Dm && Im && (0, um.jsxs)(fm.o, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              bm(), (0, UH.f)(`seasonPassLocked:${tm}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: tm
            },
            children: [(0, um.jsx)(Mm.b, {}), " ", km("homePage:getHyperRank")]
          })]
        }), "claimable" === xm && Fm && (0, um.jsxs)(Jm.b, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Am,
          onClick: () => {
            const mm = Um;
            hm("save").then((Hm => {
              const Um = cm.current;
              Hm && qm.current && Um.tier === mm.tier && Um.track === mm.track && bm()
            }))
          },
          children: [(0, um.jsx)(Gm.d, {}), km("seasonPass:saveForLater")]
        }), null !== pm && (0, um.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, um.jsx)(Rm.d, {
            name: "triangle-exclamation"
          }), " ", km(pm)]
        })]
      })
    }
    var AH = Um(5265),
      DH = Um(5576);
    let BH = null;

    function PH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      LH((0, um.jsx)(bH, {
        reward: mm,
        rewardKey: Hm,
        confirmedSkipPrice: Um
      }))
    }

    function LH(mm) {
      const Hm = Fm.NotificationProvider.showCustomPopup({
        body: mm
      });
      BH = Hm, Hm.getResult().finally((() => {
        BH === Hm && (BH = null)
      }))
    }

    function FH() {
      var mm;
      null === (mm = BH) || void 0 === mm || mm.tearDownNotification()
    }
    const hH = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function bH(mm) {
      var Hm;
      let {
        reward: Um,
        rewardKey: xm,
        confirmedSkipPrice: Bm
      } = mm;
      const {
        t: Pm,
        selectedLanguage: Fm
      } = (0, Lm.I)(), {
        userContext: Im
      } = (0, sm.e)(), pm = (0, am.k)("listen"), Km = "loaded" === pm.status ? pm.view : null, Qm = (0, hm.F)(Um), qm = (0, dm.useMemo)((() => null === Qm ? (0, hm.z)(Um) : null), [Um, Qm]), {
        tier: cm,
        track: Xm
      } = xm, tm = null !== Km && cm === Km.config.tierCount, jm = null !== (Hm = null === Km || void 0 === Km ? void 0 : Km.tileState(xm)) && void 0 !== Hm ? Hm : null, Zm = (0, km.e)((0, hm.q)(Um)), Cm = (0, AH.x)(), nm = (0, dm.useMemo)((() => (0, hm.x)(Um)), [Um]), [om, zm] = (0, dm.useState)(!1), Jm = om ? nm : null, Tm = "superGemBonus" === Um.kind && "claimed" === jm ? Um.bundleSku : null, {
        bonuses: em,
        loading: Sm
      } = (0, DH.c)(null !== Tm), rm = null === Tm ? void 0 : em.get(Tm), Vm = (null === rm || void 0 === rm ? void 0 : rm.track) === Xm ? "held" : jm;
      return (0, um.jsxs)("div", {
        className: Am()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Xm}`, {
          SeasonPassRewardPreviewFinal: tm,
          SeasonPassRewardPreviewLottery: null !== nm
        }),
        children: [(0, um.jsx)(lm.b, {
          children: (0, hm.m)(Um, Pm, Fm.code)
        }), (0, um.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, um.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Pm("seasonPass:previewTier", {
              tier: cm
            })
          }), (0, um.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Xm ? (0, um.jsx)(Mm.b, {}) : (0, um.jsx)(Rm.d, {
              name: "star"
            }), Pm("hyper" === Xm ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), tm && (0, um.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Pm("seasonPass:finalReward")
          })]
        }), (0, um.jsxs)("div", {
          className: Am()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Zm.src
          }),
          style: null !== Zm.src ? {
            "--previewGameArt": `url("${Zm.src}")`
          } : void 0,
          children: [null !== Qm && (0, um.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, um.jsx)(Nm.e, {
              profileEffect: Qm,
              name: Im.getPlayerName(),
              cosmetics: Im.getPlayerCosmetics()
            })
          }), null !== qm && (0, um.jsx)(RH, {
            outfit: qm
          }), null !== Jm && (0, um.jsx)(ym, {
            tickets: Jm
          }), null === Qm && null === qm && null === Jm && (0, um.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, um.jsx)(Em.c, {
              reward: Um
            })
          })]
        }), null !== nm && (0, um.jsx)(gm, {
          tickets: nm,
          oddsOpen: om,
          onToggleOdds: () => {
            zm(!om)
          }
        }), null !== Km && null !== jm && "empty" !== jm && (0, um.jsxs)(um.Fragment, {
          children: [!Sm && null !== Vm && "empty" !== Vm && (0, um.jsxs)("div", {
            className: Am()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Vm}`),
            children: [(0, um.jsx)(Rm.d, {
              name: hH[Vm]
            }), aH(Pm, Km, xm, Vm, Um)]
          }), (0, um.jsx)(xH, {
            reward: Um,
            rewardKey: xm,
            tileState: jm,
            claiming: "loaded" === pm.status && pm.claimingKeys.has((0, bm.r)(xm)),
            hasHyperRank: Km.state.hasHyperRank,
            skipPrice: (0, bm.o)(Km) && ("free" === Xm || Km.state.hasHyperRank) ? (0, Dm.g)(Km.config, Km.state.xp, cm) : null,
            confirmedSkipPrice: Bm,
            boostChoice: (0, bm.p)(Um, Km, Cm),
            onClaim: mm => am.c.claim(xm, mm),
            closePreview: FH,
            reopenPreview: mm => {
              PH(Um, xm, mm)
            }
          })]
        })]
      })
    }

    function aH(mm, Hm, Um, dm, xm) {
      let {
        tier: Am,
        track: Dm
      } = Um;
      const Bm = "hyper" === Dm && !Hm.state.hasHyperRank;
      switch (dm) {
        case "held":
          return "superGemBonus" === xm.kind ? mm("superGemBonuses:previewHeld", {
            bonus: xm.bonusGems.toLocaleString()
          }) : mm("seasonPass:claimed");
        case "claimed":
          return mm("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === xm.kind ? mm("superGemBonuses:previewClaimable") : mm("seasonPass:previewClaimable");
        case "needsHyper":
          return mm("seasonPass:previewNeedsHyper");
        default:
          return (0, bm.o)(Hm) ? mm(Bm ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Am
          }) : mm("seasonPass:seasonOver")
      }
    }

    function kH(mm) {
      return void 0 !== mm && !((Hm = mm).endsWith("_none") || Hm === Pm.i);
      var Hm
    }

    function RH(mm) {
      let {
        outfit: Hm,
        fallback: Um
      } = mm;
      const {
        userContext: xm
      } = (0, sm.e)(), Am = (0, dm.useRef)(null), {
        previewEmote: Dm,
        playEmote: Pm
      } = (0, pm.g)(), [Lm, Fm] = (0, dm.useState)(!1), hm = Hm.emote, bm = kH(Hm.cosmetics.cape) || kH(Hm.cosmetics.back) ? Bm.c.showcase.yaw : null;
      return Lm && void 0 !== Um ? Um : (0, um.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, um.jsx)(Im.e, {
          ref: Am,
          framing: "showcase",
          forcedCosmetics: Hm.cosmetics,
          turntableFromYaw: bm,
          dL: Dm.id,
          emotePlaySeq: Dm.seq,
          onReady: () => {
            var mm, Hm;
            null === (mm = Am.current) || void 0 === mm || mm.resetCamera(), null === (Hm = Am.current) || void 0 === Hm || Hm.setAllCosmetics(xm.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== hm && Pm(hm)
          },
          onSetupFailed: () => {
            Fm(!0)
          }
        })
      })
    }
  },
  40214: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      h: () => am
    });
    Um(6044);
    var dm = Um(50),
      xm = Um(1972),
      Am = Um(5352),
      Dm = Um(5846),
      Bm = Um(5218),
      Pm = Um(5423),
      Lm = Um(5878),
      Fm = Um(1361);

    function hm(mm) {
      let {
        cancel: Hm
      } = mm;
      const Um = null === (0, Bm.e)();
      return (0, dm.useEffect)((() => {
        Um && Hm()
      }), [Um]), null
    }

    function bm(mm, Hm, Um, dm, xm) {
      return (0, Pm.j)(mm("seasonPass:skipTitle"), (xm => (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Fm.jsx)(Lm.c, {
            reward: Um
          })
        }), (0, Fm.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Fm.jsx)("b", {
            children: mm("seasonPass:skipCardTitle", {
              tier: dm
            })
          }), (0, Fm.jsx)("span", {
            children: mm("seasonPass:skipCardDetail", {
              reward: (0, Dm.m)(Um, mm, Hm)
            })
          })]
        }), (0, Fm.jsx)(hm, {
          cancel: xm
        })]
      })), xm, "seasonPassSkip")
    }
    async function am(mm, Hm) {
      const Um = await Bm.c.skipToTier(mm, Hm);
      return Am.premiumCurrencyWalletStore.refresh(), null === Um && (0, xm.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${mm}:${Hm}`
      }), Um
    }
  },
  39739: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Dm
    });
    var dm = Um(2704),
      xm = Um(1988);
    const Am = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(mm, Hm) {
        mm !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = mm;
        for (const [dm, xm] of Hm) this.pending.set(dm, xm);
        if (null !== this.timer) return;
        const Um = this.lastSentAt + 1100 - Date.now();
        Um <= 0 ? this.send(mm) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Um), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(mm) {
        const Hm = Array.from(this.pending, (mm => {
          let [Hm, Um] = mm;
          return {
            Hx: Hm,
            Ux: Um
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Um = ++this.sends;
        for (const {
            Hx: xm
          }
          of Hm) this.latestSend.set(xm, Um);
        const dm = mm => {
            for (const {
                Hx: dm
              }
              of Hm) this.latestSend.get(dm) === Um && (mm ? this.unsaved.delete(dm) : this.unsaved.set(dm, Um))
          },
          Am = this.heldWaiters;
        this.heldWaiters = [];
        const Dm = xm.d.updateCosmetics(mm, Hm).then((() => (dm(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), dm(!1), !1))),
          Bm = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Bm, Dm]).then((mm => {
          let [Hm, Um] = mm;
          return this.sendsInFlight--, Hm && Um
        })), this.inFlight.then((mm => {
          for (const Hm of Am) Hm(mm)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(mm) {
        return [...this.unsaved.values()].some((Hm => Hm > mm))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((mm => {
          this.heldWaiters.push(mm)
        }))
      }
    };

    function Dm() {
      const mm = Am.sendCount;
      return {
        whenSaved: async () => {
          const Hm = await Am.whenSaved();
          return Am.failedSince(mm) ? "failed" : Hm ? "saved" : "unsaved"
        }
      }
    }

    function Bm(mm, Hm) {
      for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
      if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
      else
        for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
          Hx: Um,
          Ux: xm
        })
    }
  },
  40021: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      h: () => Dm,
      j: () => hm,
      n: () => Lm,
      r: () => Pm
    });
    var dm = Um(151);
    const xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Am = {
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

    function Dm(mm) {
      var Hm;
      return null !== (Hm = Am[mm]) && void 0 !== Hm ? Hm : {
        translationKey: ""
      }
    }
    const Bm = {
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

    function Pm(mm) {
      return xm.includes(mm)
    }

    function Lm(mm) {
      var Hm;
      return !0 === (null === mm || void 0 === mm || null === (Hm = mm.customAttributes) || void 0 === Hm ? void 0 : Hm.cannotEnchant)
    }

    function Fm(mm) {
      const Hm = Math.sin(mm / 80),
        Um = mm => {
          if (mm <= 0) return 0;
          if (mm > 1) return 1;
          let Hm = 0;
          const Um = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let dm = 0; dm < Um.length; dm++) {
            Hm += (dm % 2 === 0 ? 1 : -1) * Um[dm] * Math.pow(mm, 2 + dm) / (2 + dm)
          }
          return 72 * Hm
        },
        dm = .3 - .78 * Hm,
        xm = .5 - .78 * Hm,
        Am = .6 - .7 * Hm,
        Dm = .8 - .6 * Hm;
      let Bm = Um(dm),
        Pm = Um(xm) - Bm,
        Lm = Um(Am) - Pm - Bm,
        Fm = Um(Dm) - Lm - Pm - Bm;
      dm < .041 && (Pm /= 1 - Bm, Lm /= 1 - Bm, Fm /= 1 - Bm, Bm = 0), xm < .041 && (Bm /= 1 - Pm, Lm /= 1 - Pm, Fm /= 1 - Pm, Pm = 0), Am < .041 && (Bm /= 1 - Lm, Pm /= 1 - Lm, Fm /= 1 - Lm, Lm = 0), Dm < .041 && (Bm /= 1 - Fm, Pm /= 1 - Fm, Lm /= 1 - Fm, Fm = 0);
      return {
        commonProb: Bm,
        uncommonProb: Pm,
        rareProb: Lm,
        epicProb: Fm,
        legendaryProb: 1 - (Fm + Lm + Pm + Bm)
      }
    }

    function hm(mm) {
      const {
        commonProb: Hm,
        uncommonProb: Um,
        rareProb: dm,
        epicProb: xm,
        legendaryProb: Am
      } = Fm(mm);
      return [{
        item: "Tier 1",
        weight: Hm
      }, {
        item: "Tier 2",
        weight: Um
      }, {
        item: "Tier 3",
        weight: dm
      }, {
        item: "Tier 4",
        weight: xm
      }, {
        item: "Tier 5",
        weight: Am
      }]
    }

    function bm(mm, Hm) {
      const {
        min: Um,
        max: xm
      } = Bm[mm][Hm], Am = dm.d.sampleUniformIntDistribution(Um, xm, "includeMax");
      return {
        ...Fm(Am),
        level: Am
      }
    }
  },
  40227: () => {},
  40233: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);