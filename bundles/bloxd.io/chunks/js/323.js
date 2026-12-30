export const id = 323;
export const ids = [323];
export const modules = {
  42927: (mm, Hm, Um) => {
    Um.d(Hm, {
      showInterestPopup: () => Pm
    });
    Um(7753);
    var dm = Um(50),
      xm = Um(1814),
      Am = Um(7755),
      Dm = Um(7351),
      Bm = Um(1361);

    function Pm() {
      const mm = {
        saved: !1
      };
      return xm.NotificationProvider.showCustomPopup({
        body: Hm => (0, Bm.jsx)(Lm, {
          onSave: Um => {
            mm.saved = !0, (0, Dm.r)(Um), Hm()
          },
          onSkip: Hm
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          mm.saved || (0, Dm.v)("popup")
        }
      })
    }

    function Lm(mm) {
      let {
        onSave: Hm,
        onSkip: Um
      } = mm;
      return (0, dm.useEffect)((() => {
        (0, Dm.n)()
      }), []), (0, Bm.jsx)(Am.d, {
        onSave: Hm,
        onSkip: Um,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);