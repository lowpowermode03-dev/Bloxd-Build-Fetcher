export const id = 333;
export const ids = [333];
export const modules = {
  43511: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => lm
    });
    Um(43508);
    var dm = Um(50),
      xm = Um(2043),
      Am = Um(1471),
      Dm = Um(1814),
      Bm = Um(1464),
      Pm = Um(7884),
      Lm = Um(1997),
      Fm = Um(1544);
    let hm;

    function bm() {
      var mm;
      void 0 === hm && (hm = null !== (mm = window.bloxdGiftCardCode) && void 0 !== mm ? mm : null, delete window.bloxdGiftCardCode);
      return hm
    }

    function am() {
      hm = null
    }
    var km = Um(39872),
      Rm = Um(1361);

    function lm() {
      const {
        t: mm
      } = (0, Am.I)(), [Hm] = (0, dm.useState)(bm);
      return (0, dm.useEffect)((() => am), []), (0, Rm.jsxs)(Pm.g, {
        children: [(0, Rm.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Rm.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Rm.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            })
          }), (0, Rm.jsx)(Fm.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Rm.jsx)(km.b, {
              initialCode: Hm,
              onSpend: () => {
                (0, Lm.navigatePreserveSearch)(xm.g)
              }
            })
          })]
        }), (0, Rm.jsx)(Dm.PopupHost, {}), Bm.d]
      })
    }
  },
  43508: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);