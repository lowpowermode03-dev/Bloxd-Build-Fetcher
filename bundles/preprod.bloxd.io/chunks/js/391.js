export const id = 391;
export const ids = [391];
export const modules = {
  65975: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      WorldCodeAiNotEnoughGems: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(4713),
      KV = FV(1979),
      yV = FV(1870),
      IV = FV(4260),
      dV = (FV(65969), FV(1444));
    const XV = "\0";

    function MV(VV) {
      let {
        gems: GV,
        onCancel: FV,
        onGetGems: kV
      } = VV;
      const {
        t: MV
      } = (0, lV.D)(), LV = (0, fV.usePremiumCurrencyBalance)(), jV = MV("superBotXdTopUp:notEnoughCost", {
        cost: `${XV}cost${XV}`,
        balance: `${XV}balance${XV}`
      });
      return (0, dV.jsx)(yV.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, dV.jsx)(dV.Fragment, {
          children: jV.split(XV).map(((VV, FV) => FV % 2 === 0 ? VV : (0, dV.jsx)(IV.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === VV ? GV : LV
          }, VV)))
        }),
        footer: (0, dV.jsxs)("div", {
          className: iV()("WorldCodeAiNotEnoughGemsButtons", null === kV && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === kV && (0, dV.jsx)(KV.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: FV,
            children: MV("general:ok")
          }), null !== kV && (0, dV.jsxs)(dV.Fragment, {
            children: [(0, dV.jsx)(KV.N, {
              padBack: !0,
              onClick: FV,
              children: MV("general:cancel")
            }), (0, dV.jsx)(KV.h, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: kV,
              children: (0, dV.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, dV.jsx)(IV.l, {}), " ", MV("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  65969: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);