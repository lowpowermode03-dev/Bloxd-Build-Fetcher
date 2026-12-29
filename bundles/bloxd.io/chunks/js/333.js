export const id = 333;
export const ids = [333];
export const modules = {
  43175: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => fh
    });
    Bh(43173);
    var xh = Bh(52),
      Vh = Bh(2015),
      kh = Bh(1467),
      Oh = Bh(1804),
      vh = Bh(1461),
      Zh = Bh(7714),
      Rh = Bh(1974),
      nh = Bh(1546);
    let oh;

    function Wh() {
      var hh;
      void 0 === oh && (oh = null !== (hh = window.bloxdGiftCardCode) && void 0 !== hh ? hh : null, delete window.bloxdGiftCardCode);
      return oh
    }

    function Th() {
      oh = null
    }
    var Hh = Bh(39595),
      th = Bh(1364);

    function fh() {
      const {
        t: hh
      } = (0, kh.D)(), [bh] = (0, xh.useState)(Wh);
      return (0, xh.useEffect)((() => Th), []), (0, th.jsxs)(Zh.f, {
        children: [(0, th.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, th.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, th.jsx)("h1", {
              className: "FullyFancyText",
              children: hh("giftCard:heading")
            })
          }), (0, th.jsx)(nh.c, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, th.jsx)(Hh.c, {
              initialCode: bh,
              onSpend: () => {
                (0, Rh.navigatePreserveSearch)(Vh.o)
              }
            })
          })]
        }), (0, th.jsx)(Oh.PopupHost, {}), vh.e]
      })
    }
  },
  43173: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);