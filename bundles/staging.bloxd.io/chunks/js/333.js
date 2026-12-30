export const id = 333;
export const ids = [333];
export const modules = {
  43179: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => RK
    });
    iK(43172);
    var pK = iK(59),
      aK = iK(2073),
      AK = iK(1496),
      XK = iK(1854),
      VK = iK(1488),
      rK = iK(7943),
      QK = iK(2029),
      WK = iK(1574);
    let UK;

    function vK() {
      var KK;
      void 0 === UK && (UK = null !== (KK = window.bloxdGiftCardCode) && void 0 !== KK ? KK : null, delete window.bloxdGiftCardCode);
      return UK
    }

    function sK() {
      UK = null
    }
    var jK = iK(39632),
      tK = iK(1368);

    function RK() {
      const {
        t: KK
      } = (0, AK.C)(), [wK] = (0, pK.useState)(vK);
      return (0, pK.useEffect)((() => sK), []), (0, tK.jsxs)(rK.g, {
        children: [(0, tK.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, tK.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, tK.jsx)("h1", {
              className: "FullyFancyText",
              children: KK("giftCard:heading")
            })
          }), (0, tK.jsx)(WK.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, tK.jsx)(jK.d, {
              initialCode: wK,
              onSpend: () => {
                (0, QK.navigatePreserveSearch)(aK.k)
              }
            })
          })]
        }), (0, tK.jsx)(XK.PopupHost, {}), VK.d]
      })
    }
  },
  43172: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);