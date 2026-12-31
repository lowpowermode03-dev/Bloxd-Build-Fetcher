export const id = 326;
export const ids = [326];
export const modules = {
  43121: (UU, pU, aU) => {
    aU.d(pU, {
      showInterestPopup: () => sU
    });
    aU(7910);
    var EU = aU(76),
      cU = aU(1897),
      XU = aU(7916),
      dU = aU(7534),
      HU = aU(1455);

    function sU() {
      const UU = {
        saved: !1
      };
      return cU.NotificationProvider.showCustomPopup({
        body: pU => (0, HU.jsx)(hU, {
          onSave: aU => {
            UU.saved = !0, (0, dU.l)(aU), pU()
          },
          onSkip: pU
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          UU.saved || (0, dU.n)("popup")
        }
      })
    }

    function hU(UU) {
      let {
        onSave: pU,
        onSkip: aU
      } = UU;
      return (0, EU.useEffect)((() => {
        (0, dU.j)()
      }), []), (0, HU.jsx)(XU.c, {
        onSave: pU,
        onSkip: aU,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);