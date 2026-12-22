export const id = 329;
export const ids = [329];
export const modules = {
  42743: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => JI
    });
    eI(42738);
    var AI = eI(73),
      XI = eI(1962),
      aI = eI(1438),
      KI = eI(1736),
      SI = eI(1433),
      fI = eI(7149),
      GI = eI(1921),
      uI = eI(1533);
    let yI;

    function TI() {
      var II;
      void 0 === yI && (yI = null !== (II = window.bloxdGiftCardCode) && void 0 !== II ? II : null, delete window.bloxdGiftCardCode);
      return yI
    }

    function HI() {
      yI = null
    }
    var vI = eI(39046),
      cI = eI(1336);

    function JI() {
      const {
        t: II
      } = (0, aI.C)(), [LI] = (0, AI.useState)(TI);
      return (0, AI.useEffect)((() => HI), []), (0, cI.jsxs)(fI.c, {
        children: [(0, cI.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, cI.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, cI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            })
          }), (0, cI.jsx)(uI.b, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, cI.jsx)(vI.d, {
              initialCode: LI,
              onSpend: () => {
                (0, GI.navigatePreserveSearch)(XI.k)
              }
            })
          })]
        }), (0, cI.jsx)(KI.PopupHost, {}), SI.d]
      })
    }
  },
  42738: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);