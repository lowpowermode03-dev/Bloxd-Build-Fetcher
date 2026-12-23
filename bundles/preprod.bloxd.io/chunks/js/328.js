export const id = 328;
export const ids = [328];
export const modules = {
  42719: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => eV
    });
    FV(42713);
    var kV = FV(76),
      iV = FV(2084),
      lV = FV(1565),
      fV = FV(1863),
      KV = FV(1558),
      yV = FV(7336),
      IV = FV(2043),
      dV = FV(1649);
    let XV;

    function MV() {
      var VV;
      void 0 === XV && (XV = null !== (VV = window.bloxdGiftCardCode) && void 0 !== VV ? VV : null, delete window.bloxdGiftCardCode);
      return XV
    }

    function LV() {
      XV = null
    }
    var jV = FV(39106),
      RV = FV(1444);

    function eV() {
      const {
        t: VV
      } = (0, lV.D)(), [GV] = (0, kV.useState)(MV);
      return (0, kV.useEffect)((() => LV), []), (0, RV.jsxs)(yV.b, {
        children: [(0, RV.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, RV.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, RV.jsx)("h1", {
              className: "FullyFancyText",
              children: VV("giftCard:heading")
            })
          }), (0, RV.jsx)(dV.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, RV.jsx)(jV.d, {
              initialCode: GV,
              onSpend: () => {
                (0, IV.navigatePreserveSearch)(iV.i)
              }
            })
          })]
        }), (0, RV.jsx)(fV.PopupHost, {}), KV.d]
      })
    }
  },
  42713: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);