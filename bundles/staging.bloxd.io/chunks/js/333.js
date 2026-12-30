export const id = 333;
export const ids = [333];
export const modules = {
  43219: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => tw
    });
    xw(43215);
    var sw = xw(66),
      Kw = xw(2174),
      ow = xw(1567),
      vw = xw(1897),
      Ow = xw(1561),
      Ww = xw(7873),
      Sw = xw(2125),
      Cw = xw(1649);
    let Hw;

    function bw() {
      var ww;
      void 0 === Hw && (Hw = null !== (ww = window.bloxdGiftCardCode) && void 0 !== ww ? ww : null, delete window.bloxdGiftCardCode);
      return Hw
    }

    function mw() {
      Hw = null
    }
    var Dw = xw(39723),
      Yw = xw(1446);

    function tw() {
      const {
        t: ww
      } = (0, ow.I)(), [dw] = (0, sw.useState)(bw);
      return (0, sw.useEffect)((() => mw), []), (0, Yw.jsxs)(Ww.c, {
        children: [(0, Yw.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Yw.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Yw.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            })
          }), (0, Yw.jsx)(Cw.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Yw.jsx)(Dw.d, {
              initialCode: dw,
              onSpend: () => {
                (0, Sw.navigatePreserveSearch)(Kw.k)
              }
            })
          })]
        }), (0, Yw.jsx)(vw.PopupHost, {}), Ow.d]
      })
    }
  },
  43215: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);