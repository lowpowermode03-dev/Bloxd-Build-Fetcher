export const id = 393;
export const ids = [393];
export const modules = {
  66096: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      WorldCodeAiNotEnoughGems: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(4941),
      li = Ui(1939),
      Gi = Ui(1807),
      Ii = Ui(4469),
      vi = (Ui(66087), Ui(1366));
    const Si = "\0";

    function Pi(ii) {
      let {
        gems: ui,
        onCancel: Ui,
        onGetGems: ei
      } = ii;
      const {
        t: Pi
      } = (0, Wi.H)(), Di = (0, mi.usePremiumCurrencyBalance)(), Zi = Pi("superBotXdTopUp:notEnoughCost", {
        cost: `${Si}cost${Si}`,
        balance: `${Si}balance${Si}`
      });
      return (0, vi.jsx)(Gi.j, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, vi.jsx)(vi.Fragment, {
          children: Zi.split(Si).map(((ii, Ui) => Ui % 2 === 0 ? ii : (0, vi.jsx)(Ii.h, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ii ? ui : Di
          }, ii)))
        }),
        footer: (0, vi.jsxs)("div", {
          className: Ri()("WorldCodeAiNotEnoughGemsButtons", null === ei && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === ei && (0, vi.jsx)(li.e, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Ui,
            children: Pi("general:ok")
          }), null !== ei && (0, vi.jsxs)(vi.Fragment, {
            children: [(0, vi.jsx)(li.N, {
              padBack: !0,
              onClick: Ui,
              children: Pi("general:cancel")
            }), (0, vi.jsx)(li.j, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: ei,
              children: (0, vi.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, vi.jsx)(Ii.k, {}), " ", Pi("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66087: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);