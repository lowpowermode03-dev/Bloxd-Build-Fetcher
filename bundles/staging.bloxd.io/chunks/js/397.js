export const id = 397;
export const ids = [397];
export const modules = {
  66374: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      WorldCodeAiNotEnoughGems: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(5410),
      Ow = xw(2053),
      Ww = xw(1904),
      Sw = xw(4943),
      Cw = (xw(66366), xw(1446));
    const Hw = "\0";

    function bw(ww) {
      let {
        gems: dw,
        onCancel: xw,
        onGetGems: sw
      } = ww;
      const {
        t: bw
      } = (0, ow.I)(), mw = (0, vw.usePremiumCurrencyBalance)(), Dw = bw("superBotXdTopUp:notEnoughCost", {
        cost: `${Hw}cost${Hw}`,
        balance: `${Hw}balance${Hw}`
      });
      return (0, Cw.jsx)(Ww.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Cw.jsx)(Cw.Fragment, {
          children: Dw.split(Hw).map(((ww, xw) => xw % 2 === 0 ? ww : (0, Cw.jsx)(Sw.i, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ww ? dw : mw
          }, ww)))
        }),
        footer: (0, Cw.jsxs)("div", {
          className: Kw()("WorldCodeAiNotEnoughGemsButtons", null === sw && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === sw && (0, Cw.jsx)(Ow.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: xw,
            children: bw("general:ok")
          }), null !== sw && (0, Cw.jsxs)(Cw.Fragment, {
            children: [(0, Cw.jsx)(Ow.P, {
              padBack: !0,
              onClick: xw,
              children: bw("general:cancel")
            }), (0, Cw.jsx)(Ow.m, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: sw,
              children: (0, Cw.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Cw.jsx)(Sw.m, {}), " ", bw("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66366: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);