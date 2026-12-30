export const id = 323;
export const ids = [323];
export const modules = {
  42581: (KK, wK, iK) => {
    iK.d(wK, {
      showInterestPopup: () => rK
    });
    iK(7798);
    var pK = iK(59),
      aK = iK(1854),
      AK = iK(7803),
      XK = iK(7405),
      VK = iK(1368);

    function rK() {
      const KK = {
        saved: !1
      };
      return aK.NotificationProvider.showCustomPopup({
        body: wK => (0, VK.jsx)(QK, {
          onSave: iK => {
            KK.saved = !0, (0, XK.p)(iK), wK()
          },
          onSkip: wK
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          KK.saved || (0, XK.q)("popup")
        }
      })
    }

    function QK(KK) {
      let {
        onSave: wK,
        onSkip: iK
      } = KK;
      return (0, pK.useEffect)((() => {
        (0, XK.m)()
      }), []), (0, VK.jsx)(AK.d, {
        onSave: wK,
        onSkip: iK,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);