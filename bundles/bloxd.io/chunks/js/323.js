export const id = 323;
export const ids = [323];
export const modules = {
  42662: (ww, dw, xw) => {
    xw.d(dw, {
      showInterestPopup: () => Ww
    });
    xw(7720);
    var sw = xw(66),
      Kw = xw(1897),
      ow = xw(7726),
      vw = xw(7347),
      Ow = xw(1446);

    function Ww() {
      const ww = {
        saved: !1
      };
      return Kw.NotificationProvider.showCustomPopup({
        body: dw => (0, Ow.jsx)(Sw, {
          onSave: xw => {
            ww.saved = !0, (0, vw.j)(xw), dw()
          },
          onSkip: dw
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ww.saved || (0, vw.m)("popup")
        }
      })
    }

    function Sw(ww) {
      let {
        onSave: dw,
        onSkip: xw
      } = ww;
      return (0, sw.useEffect)((() => {
        (0, vw.g)()
      }), []), (0, Ow.jsx)(ow.b, {
        onSave: dw,
        onSkip: xw,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);