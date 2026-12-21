export const id = 323;
export const ids = [323];
export const modules = {
  42322: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => AE
    });
    XE(42319);
    var uE = XE(86),
      OE = XE(2087),
      pE = XE(1530),
      lE = XE(1850),
      UE = XE(1524),
      DE = XE(7327),
      qE = XE(2050),
      CE = XE(1607);
    let IE;

    function cE() {
      var EE;
      void 0 === IE && (IE = null !== (EE = window.bloxdGiftCardCode) && void 0 !== EE ? EE : null, delete window.bloxdGiftCardCode);
      return IE
    }

    function LE() {
      IE = null
    }
    var ME = XE(38639),
      eE = XE(1412);

    function AE() {
      const {
        t: EE
      } = (0, pE.F)(), [mE] = (0, uE.useState)(cE);
      return (0, uE.useEffect)((() => LE), []), (0, eE.jsxs)(DE.d, {
        children: [(0, eE.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, eE.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, eE.jsx)("h1", {
              className: "FullyFancyText",
              children: EE("giftCard:heading")
            })
          }), (0, eE.jsx)(CE.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, eE.jsx)(ME.d, {
              initialCode: mE,
              onSpend: () => {
                (0, qE.navigatePreserveSearch)(OE.h)
              }
            })
          })]
        }), (0, eE.jsx)(lE.PopupHost, {}), UE.e]
      })
    }
  },
  42319: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);