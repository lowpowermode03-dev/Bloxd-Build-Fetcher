export const id = 320;
export const ids = [320];
export const modules = {
  42640: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      showInterestPopup: () => rZ
    });
    QZ(7550);
    var aZ = QZ(74),
      sZ = QZ(1782),
      GZ = QZ(7555),
      pZ = QZ(7175),
      yZ = QZ(1395);

    function rZ() {
      const ZZ = {
        saved: !1
      };
      return sZ.NotificationProvider.showCustomPopup({
        body: fZ => (0, yZ.jsx)(NZ, {
          onSave: QZ => {
            ZZ.saved = !0, (0, pZ.m)(QZ), fZ()
          },
          onSkip: fZ
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ZZ.saved || (0, pZ.q)("popup")
        }
      })
    }

    function NZ(ZZ) {
      let {
        onSave: fZ,
        onSkip: QZ
      } = ZZ;
      return (0, aZ.useEffect)((() => {
        (0, pZ.l)()
      }), []), (0, yZ.jsx)(GZ.b, {
        onSave: fZ,
        onSkip: QZ,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);