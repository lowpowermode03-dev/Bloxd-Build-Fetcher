export const id = 319;
export const ids = [319];
export const modules = {
  42096: (ii, ui, Ui) => {
    Ui.d(ui, {
      showInterestPopup: () => Gi
    });
    Ui(7399);
    var ei = Ui(80),
      Ri = Ui(1803),
      Wi = Ui(7404),
      mi = Ui(7026),
      li = Ui(1366);

    function Gi() {
      const ii = {
        saved: !1
      };
      return Ri.NotificationProvider.showCustomPopup({
        body: ui => (0, li.jsx)(Ii, {
          onSave: Ui => {
            ii.saved = !0, (0, mi.m)(Ui), ui()
          },
          onSkip: ui
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ii.saved || (0, mi.n)("popup")
        }
      })
    }

    function Ii(ii) {
      let {
        onSave: ui,
        onSkip: Ui
      } = ii;
      return (0, ei.useEffect)((() => {
        (0, mi.i)()
      }), []), (0, li.jsx)(Wi.b, {
        onSave: ui,
        onSkip: Ui,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);