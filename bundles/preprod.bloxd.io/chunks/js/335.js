export const id = 335;
export const ids = [335];
export const modules = {
  43160: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Dm
    });
    Qm(43151);
    var am = Qm(54),
      Xm = Qm(2045),
      Om = Qm(1469),
      nm = Qm(1805),
      gm = Qm(1460),
      Ym = Qm(7894),
      cm = Qm(2007),
      Km = Qm(1523);
    let ym;

    function em() {
      var mm;
      void 0 === ym && (ym = null !== (mm = window.bloxdGiftCardCode) && void 0 !== mm ? mm : null, delete window.bloxdGiftCardCode);
      return ym
    }

    function Fm() {
      ym = null
    }
    var bm = Qm(39589),
      Vm = Qm(1375);

    function Dm() {
      const {
        t: mm
      } = (0, Om.A)(), [xm] = (0, am.useState)(em);
      return (0, am.useEffect)((() => Fm), []), (0, Vm.jsxs)(Ym.d, {
        children: [(0, Vm.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Vm.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Vm.jsx)("h1", {
              className: "FullyFancyText",
              children: mm("giftCard:heading")
            })
          }), (0, Vm.jsx)(Km.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Vm.jsx)(bm.b, {
              initialCode: xm,
              onSpend: () => {
                (0, cm.navigatePreserveSearch)(Xm.j)
              }
            })
          })]
        }), (0, Vm.jsx)(nm.PopupHost, {}), gm.d]
      })
    }
  },
  43151: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);