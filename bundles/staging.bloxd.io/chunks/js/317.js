export const id = 317;
export const ids = [317];
export const modules = {
  42008: (VV, GV, FV) => {
    FV.d(GV, {
      showInterestPopup: () => yV
    });
    FV(7137);
    var kV = FV(76),
      iV = FV(1863),
      lV = FV(7142),
      fV = FV(6735),
      KV = FV(1444);

    function yV() {
      const VV = {
        saved: !1
      };
      return iV.NotificationProvider.showCustomPopup({
        body: GV => (0, KV.jsx)(IV, {
          onSave: FV => {
            VV.saved = !0, (0, fV.k)(FV), GV()
          },
          onSkip: GV
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          VV.saved || (0, fV.o)("popup")
        }
      })
    }

    function IV(VV) {
      let {
        onSave: GV,
        onSkip: FV
      } = VV;
      return (0, kV.useEffect)((() => {
        (0, fV.h)()
      }), []), (0, KV.jsx)(lV.c, {
        onSave: GV,
        onSkip: FV,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);