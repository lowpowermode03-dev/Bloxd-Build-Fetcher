export const id = 330;
export const ids = [330];
export const modules = {
  42797: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Wt
    });
    Bt(42788);
    var kt = Bt(69),
      St = Bt(2014),
      Nt = Bt(1452),
      gt = Bt(1781),
      Lt = Bt(1446),
      Yt = Bt(7472),
      Dt = Bt(1977),
      dt = Bt(1540);
    let xt;

    function nt() {
      var tt;
      void 0 === xt && (xt = null !== (tt = window.bloxdGiftCardCode) && void 0 !== tt ? tt : null, delete window.bloxdGiftCardCode);
      return xt
    }

    function Ut() {
      xt = null
    }
    var Mt = Bt(39206),
      it = Bt(1338);

    function Wt() {
      const {
        t: tt
      } = (0, Nt.B)(), [rt] = (0, kt.useState)(nt);
      return (0, kt.useEffect)((() => Ut), []), (0, it.jsxs)(Yt.b, {
        children: [(0, it.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, it.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, it.jsx)("h1", {
              className: "FullyFancyText",
              children: tt("giftCard:heading")
            })
          }), (0, it.jsx)(dt.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, it.jsx)(Mt.c, {
              initialCode: rt,
              onSpend: () => {
                (0, Dt.navigatePreserveSearch)(St.k)
              }
            })
          })]
        }), (0, it.jsx)(gt.PopupHost, {}), Lt.b]
      })
    }
  },
  42788: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);