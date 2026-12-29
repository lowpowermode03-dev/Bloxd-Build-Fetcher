export const id = 323;
export const ids = [323];
export const modules = {
  42603: (hh, bh, Bh) => {
    Bh.d(bh, {
      showInterestPopup: () => Zh
    });
    Bh(7593);
    var xh = Bh(52),
      Vh = Bh(1804),
      kh = Bh(7597),
      Oh = Bh(7236),
      vh = Bh(1364);

    function Zh() {
      const hh = {
        saved: !1
      };
      return Vh.NotificationProvider.showCustomPopup({
        body: bh => (0, vh.jsx)(Rh, {
          onSave: Bh => {
            hh.saved = !0, (0, Oh.l)(Bh), bh()
          },
          onSkip: bh
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          hh.saved || (0, Oh.n)("popup")
        }
      })
    }

    function Rh(hh) {
      let {
        onSave: bh,
        onSkip: Bh
      } = hh;
      return (0, xh.useEffect)((() => {
        (0, Oh.k)()
      }), []), (0, vh.jsx)(kh.b, {
        onSave: bh,
        onSkip: Bh,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);