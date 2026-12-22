export const id = 329;
export const ids = [329];
export const modules = {
  42768: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Uk
    });
    Gk(42759);
    var Qk = Gk(68),
      hk = Gk(2015),
      ck = Gk(1424),
      xk = Gk(1757),
      Hk = Gk(1421),
      Jk = Gk(7291),
      dk = Gk(1976),
      Zk = Gk(1500);
    let jk;

    function Mk() {
      var kk;
      void 0 === jk && (jk = null !== (kk = window.bloxdGiftCardCode) && void 0 !== kk ? kk : null, delete window.bloxdGiftCardCode);
      return jk
    }

    function nk() {
      jk = null
    }
    var ek = Gk(38975),
      Xk = Gk(1322);

    function Uk() {
      const {
        t: kk
      } = (0, ck.F)(), [mk] = (0, Qk.useState)(Mk);
      return (0, Qk.useEffect)((() => nk), []), (0, Xk.jsxs)(Jk.d, {
        children: [(0, Xk.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Xk.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Xk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            })
          }), (0, Xk.jsx)(Zk.c, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Xk.jsx)(ek.c, {
              initialCode: mk,
              onSpend: () => {
                (0, dk.navigatePreserveSearch)(hk.n)
              }
            })
          })]
        }), (0, Xk.jsx)(xk.PopupHost, {}), Hk.c]
      })
    }
  },
  42759: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);