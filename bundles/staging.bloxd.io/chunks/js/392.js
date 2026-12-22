export const id = 392;
export const ids = [392];
export const modules = {
  66097: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      WorldCodeAiNotEnoughGems: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(4650),
      Hk = Gk(1913),
      Jk = Gk(1762),
      dk = Gk(4204),
      Zk = (Gk(66091), Gk(1322));
    const jk = "\0";

    function Mk(kk) {
      let {
        gems: mk,
        onCancel: Gk,
        onGetGems: Qk
      } = kk;
      const {
        t: Mk
      } = (0, ck.F)(), nk = (0, xk.usePremiumCurrencyBalance)(), ek = Mk("superBotXdTopUp:notEnoughCost", {
        cost: `${jk}cost${jk}`,
        balance: `${jk}balance${jk}`
      });
      return (0, Zk.jsx)(Jk.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, Zk.jsx)(Zk.Fragment, {
          children: ek.split(jk).map(((kk, Gk) => Gk % 2 === 0 ? kk : (0, Zk.jsx)(dk.f, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === kk ? mk : nk
          }, kk)))
        }),
        footer: (0, Zk.jsxs)("div", {
          className: hk()("WorldCodeAiNotEnoughGemsButtons", null === Qk && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === Qk && (0, Zk.jsx)(Hk.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Gk,
            children: Mk("general:ok")
          }), null !== Qk && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)(Hk.S, {
              padBack: !0,
              onClick: Gk,
              children: Mk("general:cancel")
            }), (0, Zk.jsx)(Hk.k, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: Qk,
              children: (0, Zk.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, Zk.jsx)(dk.g, {}), " ", Mk("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66091: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);