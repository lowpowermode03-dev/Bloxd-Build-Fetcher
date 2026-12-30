export const id = 399;
export const ids = [399];
export const modules = {
  66539: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      WorldCodeAiNotEnoughGems: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(5522),
      gm = Qm(1934),
      Ym = Qm(1807),
      cm = Qm(4998),
      Km = (Qm(66534), Qm(1375));
    const ym = "\0";

    function em(mm) {
      let {
        gems: xm,
        onCancel: Qm,
        onGetGems: am
      } = mm;
      const {
        t: em
      } = (0, Om.A)(), Fm = (0, nm.usePremiumCurrencyBalance)(), bm = em("superBotXdTopUp:notEnoughCost", {
        cost: `${ym}cost${ym}`,
        balance: `${ym}balance${ym}`
      });
      return (0, Km.jsx)(Ym.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Km.jsx)(Km.Fragment, {
          children: bm.split(ym).map(((mm, Qm) => Qm % 2 === 0 ? mm : (0, Km.jsx)(cm.j, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === mm ? xm : Fm
          }, mm)))
        }),
        footer: (0, Km.jsxs)("div", {
          className: Xm()("WorldCodeAiNotEnoughGemsButtons", null === am && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === am && (0, Km.jsx)(gm.f, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Qm,
            children: em("general:ok")
          }), null !== am && (0, Km.jsxs)(Km.Fragment, {
            children: [(0, Km.jsx)(gm.T, {
              padBack: !0,
              onClick: Qm,
              children: em("general:cancel")
            }), (0, Km.jsx)(gm.l, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: am,
              children: (0, Km.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Km.jsx)(cm.l, {}), " ", em("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66534: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);