export const id = 325;
export const ids = [325];
export const modules = {
  42505: (mm, xm, Qm) => {
    Qm.d(xm, {
      showInterestPopup: () => Ym
    });
    Qm(7767);
    var am = Qm(54),
      Xm = Qm(1805),
      Om = Qm(7770),
      nm = Qm(7392),
      gm = Qm(1375);

    function Ym() {
      const mm = {
        saved: !1
      };
      return Xm.NotificationProvider.showCustomPopup({
        body: xm => (0, gm.jsx)(cm, {
          onSave: Qm => {
            mm.saved = !0, (0, nm.n)(Qm), xm()
          },
          onSkip: xm
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          mm.saved || (0, nm.r)("popup")
        }
      })
    }

    function cm(mm) {
      let {
        onSave: xm,
        onSkip: Qm
      } = mm;
      return (0, am.useEffect)((() => {
        (0, nm.m)()
      }), []), (0, gm.jsx)(Om.d, {
        onSave: xm,
        onSkip: Qm,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);