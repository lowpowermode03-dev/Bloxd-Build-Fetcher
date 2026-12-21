export const id = 311;
export const ids = [311];
export const modules = {
  41605: (EE, mE, XE) => {
    XE.d(mE, {
      showInterestPopup: () => DE
    });
    XE(7108);
    var uE = XE(86),
      OE = XE(1850),
      pE = XE(7116),
      lE = XE(6751),
      UE = XE(1412);

    function DE() {
      const EE = {
        saved: !1
      };
      return OE.NotificationProvider.showCustomPopup({
        body: mE => (0, UE.jsx)(qE, {
          onSave: XE => {
            EE.saved = !0, (0, lE.l)(XE), mE()
          },
          onSkip: mE
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          EE.saved || (0, lE.n)("popup")
        }
      })
    }

    function qE(EE) {
      let {
        onSave: mE,
        onSkip: XE
      } = EE;
      return (0, uE.useEffect)((() => {
        (0, lE.h)()
      }), []), (0, UE.jsx)(pE.d, {
        onSave: mE,
        onSkip: XE,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);