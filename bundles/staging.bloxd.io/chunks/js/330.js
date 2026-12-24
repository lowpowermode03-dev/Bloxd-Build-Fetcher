export const id = 330;
export const ids = [330];
export const modules = {
  42719: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Qi
    });
    Ui(42712);
    var ei = Ui(80),
      Ri = Ui(2051),
      Wi = Ui(1470),
      mi = Ui(1803),
      li = Ui(1466),
      Gi = Ui(7566),
      Ii = Ui(2013),
      vi = Ui(1557);
    let Si;

    function Pi() {
      var ii;
      void 0 === Si && (Si = null !== (ii = window.bloxdGiftCardCode) && void 0 !== ii ? ii : null, delete window.bloxdGiftCardCode);
      return Si
    }

    function Di() {
      Si = null
    }
    var Zi = Ui(39153),
      Xi = Ui(1366);

    function Qi() {
      const {
        t: ii
      } = (0, Wi.H)(), [ui] = (0, ei.useState)(Pi);
      return (0, ei.useEffect)((() => Di), []), (0, Xi.jsxs)(Gi.e, {
        children: [(0, Xi.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Xi.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Xi.jsx)("h1", {
              className: "FullyFancyText",
              children: ii("giftCard:heading")
            })
          }), (0, Xi.jsx)(vi.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Xi.jsx)(Zi.b, {
              initialCode: ui,
              onSpend: () => {
                (0, Ii.navigatePreserveSearch)(Ri.m)
              }
            })
          })]
        }), (0, Xi.jsx)(mi.PopupHost, {}), li.d]
      })
    }
  },
  42712: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);