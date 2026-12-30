export const id = 335;
export const ids = [335];
export const modules = {
  43494: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => jD
    });
    aD(43491);
    var cD = aD(70),
      mD = aD(2125),
      kD = aD(1522),
      TD = aD(1870),
      vD = aD(1518),
      nD = aD(7922),
      sD = aD(2079),
      ID = aD(1583);
    let uD;

    function yD() {
      var DD;
      void 0 === uD && (uD = null !== (DD = window.bloxdGiftCardCode) && void 0 !== DD ? DD : null, delete window.bloxdGiftCardCode);
      return uD
    }

    function SD() {
      uD = null
    }
    var CD = aD(39903),
      FD = aD(1435);

    function jD() {
      const {
        t: DD
      } = (0, kD.H)(), [ED] = (0, cD.useState)(yD);
      return (0, cD.useEffect)((() => SD), []), (0, FD.jsxs)(nD.g, {
        children: [(0, FD.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, FD.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, FD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            })
          }), (0, FD.jsx)(ID.c, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, FD.jsx)(CD.e, {
              initialCode: ED,
              onSpend: () => {
                (0, sD.navigatePreserveSearch)(mD.k)
              }
            })
          })]
        }), (0, FD.jsx)(TD.PopupHost, {}), vD.d]
      })
    }
  },
  43491: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);