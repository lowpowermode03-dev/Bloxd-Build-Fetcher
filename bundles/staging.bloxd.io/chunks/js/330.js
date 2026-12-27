export const id = 330;
export const ids = [330];
export const modules = {
  43281: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => qZ
    });
    QZ(43275);
    var aZ = QZ(74),
      sZ = QZ(2006),
      GZ = QZ(1509),
      pZ = QZ(1782),
      yZ = QZ(1506),
      rZ = QZ(7682),
      NZ = QZ(1970),
      gZ = QZ(1581);
    let IZ;

    function CZ() {
      var ZZ;
      void 0 === IZ && (IZ = null !== (ZZ = window.bloxdGiftCardCode) && void 0 !== ZZ ? ZZ : null, delete window.bloxdGiftCardCode);
      return IZ
    }

    function KZ() {
      IZ = null
    }
    var vZ = QZ(39671),
      uZ = QZ(1395);

    function qZ() {
      const {
        t: ZZ
      } = (0, GZ.J)(), [fZ] = (0, aZ.useState)(CZ);
      return (0, aZ.useEffect)((() => KZ), []), (0, uZ.jsxs)(rZ.e, {
        children: [(0, uZ.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, uZ.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, uZ.jsx)("h1", {
              className: "FullyFancyText",
              children: ZZ("giftCard:heading")
            })
          }), (0, uZ.jsx)(gZ.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, uZ.jsx)(vZ.c, {
              initialCode: fZ,
              onSpend: () => {
                (0, NZ.navigatePreserveSearch)(sZ.m)
              }
            })
          })]
        }), (0, uZ.jsx)(pZ.PopupHost, {}), yZ.b]
      })
    }
  },
  43275: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);