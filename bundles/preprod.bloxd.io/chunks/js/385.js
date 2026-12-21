export const id = 385;
export const ids = [385];
export const modules = {
  65194: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      WorldCodeAiNotEnoughGems: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(4636),
      UE = XE(1991),
      DE = XE(1859),
      qE = XE(4216),
      CE = (XE(65189), XE(1412));
    const IE = "\0";

    function cE(EE) {
      let {
        gems: mE,
        onCancel: XE,
        onGetGems: uE
      } = EE;
      const {
        t: cE
      } = (0, pE.F)(), LE = (0, lE.usePremiumCurrencyBalance)(), ME = cE("superBotXdTopUp:notEnoughCost", {
        cost: `${IE}cost${IE}`,
        balance: `${IE}balance${IE}`
      });
      return (0, CE.jsx)(DE.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, CE.jsx)(CE.Fragment, {
          children: ME.split(IE).map(((EE, XE) => XE % 2 === 0 ? EE : (0, CE.jsx)(qE.f, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === EE ? mE : LE
          }, EE)))
        }),
        footer: (0, CE.jsxs)("div", {
          className: OE()("WorldCodeAiNotEnoughGemsButtons", null === uE && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === uE && (0, CE.jsx)(UE.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: XE,
            children: cE("general:ok")
          }), null !== uE && (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsx)(UE.P, {
              padBack: !0,
              onClick: XE,
              children: cE("general:cancel")
            }), (0, CE.jsx)(UE.o, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: uE,
              children: (0, CE.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, CE.jsx)(qE.g, {}), " ", cE("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  65189: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);