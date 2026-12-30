export const id = 397;
export const ids = [397];
export const modules = {
  66820: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      WorldCodeAiNotEnoughGems: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(5454),
      VK = iK(1974),
      rK = iK(1856),
      QK = iK(4942),
      WK = (iK(66816), iK(1368));
    const UK = "\0";

    function vK(KK) {
      let {
        gems: wK,
        onCancel: iK,
        onGetGems: pK
      } = KK;
      const {
        t: vK
      } = (0, AK.C)(), sK = (0, XK.usePremiumCurrencyBalance)(), jK = vK("superBotXdTopUp:notEnoughCost", {
        cost: `${UK}cost${UK}`,
        balance: `${UK}balance${UK}`
      });
      return (0, WK.jsx)(rK.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, WK.jsx)(WK.Fragment, {
          children: jK.split(UK).map(((KK, iK) => iK % 2 === 0 ? KK : (0, WK.jsx)(QK.k, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === KK ? wK : sK
          }, KK)))
        }),
        footer: (0, WK.jsxs)("div", {
          className: aK()("WorldCodeAiNotEnoughGemsButtons", null === pK && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === pK && (0, WK.jsx)(VK.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: iK,
            children: vK("general:ok")
          }), null !== pK && (0, WK.jsxs)(WK.Fragment, {
            children: [(0, WK.jsx)(VK.R, {
              padBack: !0,
              onClick: iK,
              children: vK("general:cancel")
            }), (0, WK.jsx)(VK.k, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: pK,
              children: (0, WK.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, WK.jsx)(QK.n, {}), " ", vK("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66816: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);