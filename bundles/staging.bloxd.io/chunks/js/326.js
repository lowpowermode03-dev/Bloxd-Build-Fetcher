export const id = 326;
export const ids = [326];
export const modules = {
  42865: (CC, FC, zC) => {
    zC.d(FC, {
      showInterestPopup: () => kC
    });
    zC(7943);
    var IC = zC(81),
      wC = zC(1874),
      cC = zC(7945),
      gC = zC(7543),
      yC = zC(1449);

    function kC() {
      const CC = {
        saved: !1
      };
      return wC.NotificationProvider.showCustomPopup({
        body: FC => (0, yC.jsx)(GC, {
          onSave: zC => {
            CC.saved = !0, (0, gC.o)(zC), FC()
          },
          onSkip: FC
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          CC.saved || (0, gC.p)("popup")
        }
      })
    }

    function GC(CC) {
      let {
        onSave: FC,
        onSkip: zC
      } = CC;
      return (0, IC.useEffect)((() => {
        (0, gC.l)()
      }), []), (0, yC.jsx)(cC.d, {
        onSave: FC,
        onSkip: zC,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);