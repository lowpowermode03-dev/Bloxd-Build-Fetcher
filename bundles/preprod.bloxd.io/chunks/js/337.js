export const id = 337;
export const ids = [337];
export const modules = {
  43722: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => VU
    });
    aU(43717);
    var EU = aU(76),
      cU = aU(2108),
      XU = aU(1609),
      dU = aU(1897),
      HU = aU(1604),
      sU = aU(8047),
      hU = aU(2071),
      DU = aU(1651);
    let vU;

    function AU() {
      var UU;
      void 0 === vU && (vU = null !== (UU = window.bloxdGiftCardCode) && void 0 !== UU ? UU : null, delete window.bloxdGiftCardCode);
      return vU
    }

    function nU() {
      vU = null
    }
    var MU = aU(40164),
      KU = aU(1455);

    function VU() {
      const {
        t: UU
      } = (0, XU.J)(), [pU] = (0, EU.useState)(AU);
      return (0, EU.useEffect)((() => nU), []), (0, KU.jsxs)(sU.h, {
        children: [(0, KU.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, KU.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, KU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            })
          }), (0, KU.jsx)(DU.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, KU.jsx)(MU.c, {
              initialCode: pU,
              onSpend: () => {
                (0, hU.navigatePreserveSearch)(cU.q)
              }
            })
          })]
        }), (0, KU.jsx)(dU.PopupHost, {}), HU.c]
      })
    }
  },
  43717: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);