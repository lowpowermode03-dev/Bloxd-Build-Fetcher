export const id = 397;
export const ids = [397];
export const modules = {
  66782: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      WorldCodeAiNotEnoughGems: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(5300),
      vh = Bh(1924),
      Zh = Bh(1806),
      Rh = Bh(4803),
      nh = (Bh(66776), Bh(1364));
    const oh = "\0";

    function Wh(hh) {
      let {
        gems: bh,
        onCancel: Bh,
        onGetGems: xh
      } = hh;
      const {
        t: Wh
      } = (0, kh.D)(), Th = (0, Oh.usePremiumCurrencyBalance)(), Hh = Wh("superBotXdTopUp:notEnoughCost", {
        cost: `${oh}cost${oh}`,
        balance: `${oh}balance${oh}`
      });
      return (0, nh.jsx)(Zh.l, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, nh.jsx)(nh.Fragment, {
          children: Hh.split(oh).map(((hh, Bh) => Bh % 2 === 0 ? hh : (0, nh.jsx)(Rh.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === hh ? bh : Th
          }, hh)))
        }),
        footer: (0, nh.jsxs)("div", {
          className: Vh()("WorldCodeAiNotEnoughGemsButtons", null === xh && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === xh && (0, nh.jsx)(vh.c, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Bh,
            children: Wh("general:ok")
          }), null !== xh && (0, nh.jsxs)(nh.Fragment, {
            children: [(0, nh.jsx)(vh.R, {
              padBack: !0,
              onClick: Bh,
              children: Wh("general:cancel")
            }), (0, nh.jsx)(vh.l, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: xh,
              children: (0, nh.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, nh.jsx)(Rh.n, {}), " ", Wh("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66776: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);