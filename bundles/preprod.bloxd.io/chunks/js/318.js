export const id = 318;
export const ids = [318];
export const modules = {
  41986: (kk, mk, Gk) => {
    Gk.d(mk, {
      showInterestPopup: () => Jk
    });
    Gk(7081);
    var Qk = Gk(68),
      hk = Gk(1757),
      ck = Gk(7087),
      xk = Gk(6706),
      Hk = Gk(1322);

    function Jk() {
      const kk = {
        saved: !1
      };
      return hk.NotificationProvider.showCustomPopup({
        body: mk => (0, Hk.jsx)(dk, {
          onSave: Gk => {
            kk.saved = !0, (0, xk.o)(Gk), mk()
          },
          onSkip: mk
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          kk.saved || (0, xk.q)("popup")
        }
      })
    }

    function dk(kk) {
      let {
        onSave: mk,
        onSkip: Gk
      } = kk;
      return (0, Qk.useEffect)((() => {
        (0, xk.l)()
      }), []), (0, Hk.jsx)(ck.c, {
        onSave: mk,
        onSkip: Gk,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);