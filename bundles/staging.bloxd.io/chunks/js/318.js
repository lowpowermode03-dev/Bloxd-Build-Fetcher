export const id = 318;
export const ids = [318];
export const modules = {
  42114: (FF, LF, yF) => {
    yF.d(LF, {
      showInterestPopup: () => uF
    });
    yF(7087);
    var EF = yF(70),
      VF = yF(1789),
      UF = yF(7090),
      ZF = yF(6680),
      pF = yF(1343);

    function uF() {
      const FF = {
        saved: !1
      };
      return VF.NotificationProvider.showCustomPopup({
        body: LF => (0, pF.jsx)(HF, {
          onSave: yF => {
            FF.saved = !0, (0, ZF.k)(yF), LF()
          },
          onSkip: LF
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          FF.saved || (0, ZF.n)("popup")
        }
      })
    }

    function HF(FF) {
      let {
        onSave: LF,
        onSkip: yF
      } = FF;
      return (0, EF.useEffect)((() => {
        (0, ZF.j)()
      }), []), (0, pF.jsx)(UF.c, {
        onSave: LF,
        onSkip: yF,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);