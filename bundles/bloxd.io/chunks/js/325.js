export const id = 325;
export const ids = [325];
export const modules = {
  42882: (DD, ED, aD) => {
    aD.d(ED, {
      showInterestPopup: () => nD
    });
    aD(7794);
    var cD = aD(70),
      mD = aD(1870),
      kD = aD(7802),
      TD = aD(7474),
      vD = aD(1435);

    function nD() {
      const DD = {
        saved: !1
      };
      return mD.NotificationProvider.showCustomPopup({
        body: ED => (0, vD.jsx)(sD, {
          onSave: aD => {
            DD.saved = !0, (0, TD.l)(aD), ED()
          },
          onSkip: ED
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          DD.saved || (0, TD.m)("popup")
        }
      })
    }

    function sD(DD) {
      let {
        onSave: ED,
        onSkip: aD
      } = DD;
      return (0, cD.useEffect)((() => {
        (0, TD.k)()
      }), []), (0, vD.jsx)(kD.b, {
        onSave: ED,
        onSkip: aD,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);