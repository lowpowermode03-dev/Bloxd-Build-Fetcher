export const id = 319;
export const ids = [319];
export const modules = {
  42177: (tt, rt, Bt) => {
    Bt.d(rt, {
      showInterestPopup: () => Yt
    });
    Bt(7265);
    var kt = Bt(69),
      St = Bt(1781),
      Nt = Bt(7271),
      gt = Bt(6847),
      Lt = Bt(1338);

    function Yt() {
      const tt = {
        saved: !1
      };
      return St.NotificationProvider.showCustomPopup({
        body: rt => (0, Lt.jsx)(Dt, {
          onSave: Bt => {
            tt.saved = !0, (0, gt.o)(Bt), rt()
          },
          onSkip: rt
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          tt.saved || (0, gt.q)("popup")
        }
      })
    }

    function Dt(tt) {
      let {
        onSave: rt,
        onSkip: Bt
      } = tt;
      return (0, kt.useEffect)((() => {
        (0, gt.k)()
      }), []), (0, Lt.jsx)(Nt.d, {
        onSave: rt,
        onSkip: Bt,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);