export const id = 329;
export const ids = [329];
export const modules = {
  42836: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => eF
    });
    yF(42831);
    var EF = yF(70),
      VF = yF(2049),
      UF = yF(1469),
      ZF = yF(1789),
      pF = yF(1461),
      uF = yF(7275),
      HF = yF(2001),
      NF = yF(1546);
    let rF;

    function AF() {
      var FF;
      void 0 === rF && (rF = null !== (FF = window.bloxdGiftCardCode) && void 0 !== FF ? FF : null, delete window.bloxdGiftCardCode);
      return rF
    }

    function CF() {
      rF = null
    }
    var JF = yF(39125),
      GF = yF(1343);

    function eF() {
      const {
        t: FF
      } = (0, UF.H)(), [LF] = (0, EF.useState)(AF);
      return (0, EF.useEffect)((() => CF), []), (0, GF.jsxs)(uF.b, {
        children: [(0, GF.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, GF.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, GF.jsx)("h1", {
              className: "FullyFancyText",
              children: FF("giftCard:heading")
            })
          }), (0, GF.jsx)(NF.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, GF.jsx)(JF.d, {
              initialCode: LF,
              onSpend: () => {
                (0, HF.navigatePreserveSearch)(VF.h)
              }
            })
          })]
        }), (0, GF.jsx)(ZF.PopupHost, {}), pF.e]
      })
    }
  },
  42831: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);