export const id = 392;
export const ids = [392];
export const modules = {
  66181: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      WorldCodeAiNotEnoughGems: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(4558),
      SI = eI(1853),
      fI = eI(1743),
      GI = eI(4089),
      uI = (eI(66173), eI(1336));
    const yI = "\0";

    function TI(II) {
      let {
        gems: LI,
        onCancel: eI,
        onGetGems: AI
      } = II;
      const {
        t: TI
      } = (0, aI.C)(), HI = (0, KI.usePremiumCurrencyBalance)(), vI = TI("superBotXdTopUp:notEnoughCost", {
        cost: `${yI}cost${yI}`,
        balance: `${yI}balance${yI}`
      });
      return (0, uI.jsx)(fI.m, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, uI.jsx)(uI.Fragment, {
          children: vI.split(yI).map(((II, eI) => eI % 2 === 0 ? II : (0, uI.jsx)(GI.k, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === II ? LI : HI
          }, II)))
        }),
        footer: (0, uI.jsxs)("div", {
          className: XI()("WorldCodeAiNotEnoughGemsButtons", null === AI && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === AI && (0, uI.jsx)(SI.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: eI,
            children: TI("general:ok")
          }), null !== AI && (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsx)(SI.N, {
              padBack: !0,
              onClick: eI,
              children: TI("general:cancel")
            }), (0, uI.jsx)(SI.k, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: AI,
              children: (0, uI.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, uI.jsx)(GI.l, {}), " ", TI("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66173: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);