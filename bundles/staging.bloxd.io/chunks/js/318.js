export const id = 318;
export const ids = [318];
export const modules = {
  41998: (II, LI, eI) => {
    eI.d(LI, {
      showInterestPopup: () => fI
    });
    eI(6932);
    var AI = eI(73),
      XI = eI(1736),
      aI = eI(6940),
      KI = eI(6562),
      SI = eI(1336);

    function fI() {
      const II = {
        saved: !1
      };
      return XI.NotificationProvider.showCustomPopup({
        body: LI => (0, SI.jsx)(GI, {
          onSave: eI => {
            II.saved = !0, (0, KI.i)(eI), LI()
          },
          onSkip: LI
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          II.saved || (0, KI.m)("popup")
        }
      })
    }

    function GI(II) {
      let {
        onSave: LI,
        onSkip: eI
      } = II;
      return (0, AI.useEffect)((() => {
        (0, KI.g)()
      }), []), (0, SI.jsx)(aI.e, {
        onSave: LI,
        onSkip: eI,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);