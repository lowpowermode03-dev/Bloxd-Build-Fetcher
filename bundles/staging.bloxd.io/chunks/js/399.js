export const id = 399;
export const ids = [399];
export const modules = {
  66997: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      WorldCodeAiNotEnoughGems: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(5435),
      vD = aD(2012),
      nD = aD(1877),
      sD = aD(4904),
      ID = (aD(66991), aD(1435));
    const uD = "\0";

    function yD(DD) {
      let {
        gems: ED,
        onCancel: aD,
        onGetGems: cD
      } = DD;
      const {
        t: yD
      } = (0, kD.H)(), SD = (0, TD.usePremiumCurrencyBalance)(), CD = yD("superBotXdTopUp:notEnoughCost", {
        cost: `${uD}cost${uD}`,
        balance: `${uD}balance${uD}`
      });
      return (0, ID.jsx)(nD.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, ID.jsx)(ID.Fragment, {
          children: CD.split(uD).map(((DD, aD) => aD % 2 === 0 ? DD : (0, ID.jsx)(sD.f, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === DD ? ED : SD
          }, DD)))
        }),
        footer: (0, ID.jsxs)("div", {
          className: mD()("WorldCodeAiNotEnoughGemsButtons", null === cD && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === cD && (0, ID.jsx)(vD.h, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: aD,
            children: yD("general:ok")
          }), null !== cD && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)(vD.R, {
              padBack: !0,
              onClick: aD,
              children: yD("general:cancel")
            }), (0, ID.jsx)(vD.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: cD,
              children: (0, ID.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, ID.jsx)(sD.g, {}), " ", yD("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66991: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);