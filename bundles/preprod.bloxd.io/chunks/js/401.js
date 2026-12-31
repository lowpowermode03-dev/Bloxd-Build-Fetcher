export const id = 401;
export const ids = [401];
export const modules = {
  67438: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      WorldCodeAiNotEnoughGems: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(5559),
      HU = aU(2018),
      sU = aU(1901),
      hU = aU(5038),
      DU = (aU(67429), aU(1455));
    const vU = "\0";

    function AU(UU) {
      let {
        gems: pU,
        onCancel: aU,
        onGetGems: EU
      } = UU;
      const {
        t: AU
      } = (0, XU.J)(), nU = (0, dU.usePremiumCurrencyBalance)(), MU = AU("superBotXdTopUp:notEnoughCost", {
        cost: `${vU}cost${vU}`,
        balance: `${vU}balance${vU}`
      });
      return (0, DU.jsx)(sU.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, DU.jsx)(DU.Fragment, {
          children: MU.split(vU).map(((UU, aU) => aU % 2 === 0 ? UU : (0, DU.jsx)(hU.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === UU ? pU : nU
          }, UU)))
        }),
        footer: (0, DU.jsxs)("div", {
          className: cU()("WorldCodeAiNotEnoughGemsButtons", null === EU && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === EU && (0, DU.jsx)(HU.c, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: aU,
            children: AU("general:ok")
          }), null !== EU && (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)(HU.K, {
              padBack: !0,
              onClick: aU,
              children: AU("general:cancel")
            }), (0, DU.jsx)(HU.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: EU,
              children: (0, DU.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, DU.jsx)(hU.n, {}), " ", AU("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  67429: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);