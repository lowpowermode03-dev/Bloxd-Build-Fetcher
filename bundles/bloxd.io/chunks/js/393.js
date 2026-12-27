export const id = 393;
export const ids = [393];
export const modules = {
  66842: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      WorldCodeAiNotEnoughGems: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(4988),
      yZ = QZ(1909),
      rZ = QZ(1791),
      NZ = QZ(4513),
      gZ = (QZ(66833), QZ(1395));
    const IZ = "\0";

    function CZ(ZZ) {
      let {
        gems: fZ,
        onCancel: QZ,
        onGetGems: aZ
      } = ZZ;
      const {
        t: CZ
      } = (0, GZ.J)(), KZ = (0, pZ.usePremiumCurrencyBalance)(), vZ = CZ("superBotXdTopUp:notEnoughCost", {
        cost: `${IZ}cost${IZ}`,
        balance: `${IZ}balance${IZ}`
      });
      return (0, gZ.jsx)(rZ.i, {
        className: "WorldCodeAiNotEnoughGems",
        title: "homePage:premiumCurrencyNotEnough",
        subtitle: (0, gZ.jsx)(gZ.Fragment, {
          children: vZ.split(IZ).map(((ZZ, QZ) => QZ % 2 === 0 ? ZZ : (0, gZ.jsx)(NZ.f, {
            className: "WorldCodeAiGemAmount",
            amount: "cost" === ZZ ? fZ : KZ
          }, ZZ)))
        }),
        footer: (0, gZ.jsxs)("div", {
          className: sZ()("WorldCodeAiNotEnoughGemsButtons", null === aZ && "WorldCodeAiNotEnoughGemsButtons-single"),
          children: [null === aZ && (0, gZ.jsx)(yZ.d, {
            padBack: !0,
            padDefaultFocus: !0,
            onClick: QZ,
            children: CZ("general:ok")
          }), null !== aZ && (0, gZ.jsxs)(gZ.Fragment, {
            children: [(0, gZ.jsx)(yZ.M, {
              padBack: !0,
              onClick: QZ,
              children: CZ("general:cancel")
            }), (0, gZ.jsx)(yZ.k, {
              padDefaultFocus: !0,
              analyticsClick: {
                id: "ai_helper.super_bot_get_super_gems"
              },
              onClick: aZ,
              children: (0, gZ.jsxs)("span", {
                className: "WorldCodeAiNotEnoughGemsGet",
                children: [(0, gZ.jsx)(NZ.g, {}), " ", CZ("homePage:getPremiumCurrency")]
              })
            })]
          })]
        })
      })
    }
  },
  66833: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);