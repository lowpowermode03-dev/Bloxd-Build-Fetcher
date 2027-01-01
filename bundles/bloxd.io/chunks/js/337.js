export const id = 337;
export const ids = [337];
export const modules = {
  43488: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => tC
    });
    zC(43480);
    var IC = zC(81),
      wC = zC(2115),
      cC = zC(1598),
      gC = zC(1874),
      yC = zC(1593),
      kC = zC(8052),
      GC = zC(2068),
      vC = zC(1644);
    let pC;

    function nC() {
      var CC;
      void 0 === pC && (pC = null !== (CC = window.bloxdGiftCardCode) && void 0 !== CC ? CC : null, delete window.bloxdGiftCardCode);
      return pC
    }

    function MC() {
      pC = null
    }
    var NC = zC(39852),
      iC = zC(1449);

    function tC() {
      const {
        t: CC
      } = (0, cC.D)(), [FC] = (0, IC.useState)(nC);
      return (0, IC.useEffect)((() => MC), []), (0, iC.jsxs)(kC.f, {
        children: [(0, iC.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, iC.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, iC.jsx)("h1", {
              className: "FullyFancyText",
              children: CC("giftCard:heading")
            })
          }), (0, iC.jsx)(vC.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, iC.jsx)(NC.b, {
              initialCode: FC,
              onSpend: () => {
                (0, GC.navigatePreserveSearch)(wC.j)
              }
            })
          })]
        }), (0, iC.jsx)(gC.PopupHost, {}), yC.b]
      })
    }
  },
  43480: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);