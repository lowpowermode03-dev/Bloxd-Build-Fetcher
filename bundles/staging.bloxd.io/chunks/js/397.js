export const id = 397;
export const ids = [397];
export const modules = {
  66778: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      WorldCodeAiNotEnoughGems: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(5352),
      Bm = Um(1946),
      Pm = Um(1820),
      Lm = Um(4911),
      Fm = (Um(66774), Um(1361));
    const hm = "\0";

    function bm(mm) {
      let {
        gems: Hm,
        onCancel: Um,
        onGetGems: dm
      } = mm;
      const {
        t: bm
      } = (0, Am.I)(), am = (0, Dm.usePremiumCurrencyBalance)(), km = bm("superBotXdTopUp:notEnoughCost", {
        cost: `${hm}cost${hm}`,
        balance: `${hm}balance${hm}`
      });
      return (0, Fm.jsx)(Pm.m, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Fm.jsx)(Fm.Fragment, {
          children: km.split(hm).map(((mm, Um) => Um % 2 === 0 ? mm : (0, Fm.jsx)(Lm.d, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === mm ? Hm : am
          }, mm)))
        }),
        footer: (0, Fm.jsxs)("div", {
          className: xm()("WorldCodeAiNotEnoughGemsButtons", null === dm && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === dm && (0, Fm.jsx)(Bm.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Um,
            children: bm("general:ok")
          }), null !== dm && (0, Fm.jsxs)(Fm.Fragment, {
            children: [(0, Fm.jsx)(Bm.N, {
              padBack: !0,
              onClick: Um,
              children: bm("general:cancel")
            }), (0, Fm.jsx)(Bm.h, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: dm,
              children: (0, Fm.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Fm.jsx)(Lm.g, {}), " ", bm("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66774: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);