export const id = 401;
export const ids = [401];
export const modules = {
  66722: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      WorldCodeAiNotEnoughGems: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(5539),
      yC = zC(1992),
      kC = zC(1880),
      GC = zC(5043),
      vC = (zC(66719), zC(1449));
    const pC = "\0";

    function nC(CC) {
      let {
        gems: FC,
        onCancel: zC,
        onGetGems: IC
      } = CC;
      const {
        t: nC
      } = (0, cC.D)(), MC = (0, gC.usePremiumCurrencyBalance)(), NC = nC("superBotXdTopUp:notEnoughCost", {
        cost: `${pC}cost${pC}`,
        balance: `${pC}balance${pC}`
      });
      return (0, vC.jsx)(kC.g, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, vC.jsx)(vC.Fragment, {
          children: NC.split(pC).map(((CC, zC) => zC % 2 === 0 ? CC : (0, vC.jsx)(GC.g, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === CC ? FC : MC
          }, CC)))
        }),
        footer: (0, vC.jsxs)("div", {
          className: wC()("WorldCodeAiNotEnoughGemsButtons", null === IC && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === IC && (0, vC.jsx)(yC.h, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: zC,
            children: nC("general:ok")
          }), null !== IC && (0, vC.jsxs)(vC.Fragment, {
            children: [(0, vC.jsx)(yC.V, {
              padBack: !0,
              onClick: zC,
              children: nC("general:cancel")
            }), (0, vC.jsx)(yC.q, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: IC,
              children: (0, vC.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, vC.jsx)(GC.h, {}), " ", nC("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66719: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);