export const id = 392;
export const ids = [392];
export const modules = {
  66059: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      WorldCodeAiNotEnoughGems: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(4648),
      pF = yF(1936),
      uF = yF(1798),
      HF = yF(4183),
      NF = (yF(66056), yF(1343));
    const rF = "\0";

    function AF(FF) {
      let {
        gems: LF,
        onCancel: yF,
        onGetGems: EF
      } = FF;
      const {
        t: AF
      } = (0, UF.H)(), CF = (0, ZF.usePremiumCurrencyBalance)(), JF = AF("superBotXdTopUp:notEnoughCost", {
        cost: `${rF}cost${rF}`,
        balance: `${rF}balance${rF}`
      });
      return (0, NF.jsx)(uF.l, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, NF.jsx)(NF.Fragment, {
          children: JF.split(rF).map(((FF, yF) => yF % 2 === 0 ? FF : (0, NF.jsx)(HF.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === FF ? LF : CF
          }, FF)))
        }),
        footer: (0, NF.jsxs)("div", {
          className: VF()("WorldCodeAiNotEnoughGemsButtons", null === EF && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === EF && (0, NF.jsx)(pF.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: yF,
            children: AF("general:ok")
          }), null !== EF && (0, NF.jsxs)(NF.Fragment, {
            children: [(0, NF.jsx)(pF.I, {
              padBack: !0,
              onClick: yF,
              children: AF("general:cancel")
            }), (0, NF.jsx)(pF.i, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: EF,
              children: (0, NF.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, NF.jsx)(HF.n, {}), " ", AF("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66056: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);