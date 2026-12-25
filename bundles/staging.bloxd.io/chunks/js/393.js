export const id = 393;
export const ids = [393];
export const modules = {
  65931: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      WorldCodeAiNotEnoughGems: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(4825),
      Lt = Bt(1902),
      Yt = Bt(1784),
      Dt = Bt(4354),
      dt = (Bt(65929), Bt(1338));
    const xt = "\0";

    function nt(tt) {
      let {
        gems: rt,
        onCancel: Bt,
        onGetGems: kt
      } = tt;
      const {
        t: nt
      } = (0, Nt.B)(), Ut = (0, gt.usePremiumCurrencyBalance)(), Mt = nt("superBotXdTopUp:notEnoughCost", {
        cost: `${xt}cost${xt}`,
        balance: `${xt}balance${xt}`
      });
      return (0, dt.jsx)(Yt.k, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, dt.jsx)(dt.Fragment, {
          children: Mt.split(xt).map(((tt, Bt) => Bt % 2 === 0 ? tt : (0, dt.jsx)(Dt.h, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === tt ? rt : Ut
          }, tt)))
        }),
        footer: (0, dt.jsxs)("div", {
          className: St()("WorldCodeAiNotEnoughGemsButtons", null === kt && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === kt && (0, dt.jsx)(Lt.g, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: Bt,
            children: nt("general:ok")
          }), null !== kt && (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsx)(Lt.R, {
              padBack: !0,
              onClick: Bt,
              children: nt("general:cancel")
            }), (0, dt.jsx)(Lt.l, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: kt,
              children: (0, dt.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, dt.jsx)(Dt.i, {}), " ", nt("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  65929: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);