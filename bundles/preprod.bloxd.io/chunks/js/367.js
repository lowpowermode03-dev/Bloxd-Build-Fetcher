export const id = 367;
export const ids = [367];
export const modules = {
  55481: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      openSeasonPassRewardsCreditedPopup: () => pZ
    });
    var aZ = QZ(1782),
      sZ = QZ(1791),
      GZ = QZ(1395);

    function pZ(ZZ) {
      aZ.NotificationProvider.showCustomPopup({
        body: fZ => (0, GZ.jsx)(sZ.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: fZ
          },
          children: (0, GZ.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ZZ.map((ZZ => {
              let {
                name: fZ,
                amount: QZ
              } = ZZ;
              return (0, GZ.jsx)("li", {
                children: `+${QZ.toLocaleString()} ${fZ}`
              }, fZ)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);