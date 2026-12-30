export const id = 373;
export const ids = [373];
export const modules = {
  55466: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      openSeasonPassRewardsCreditedPopup: () => nm
    });
    var am = Qm(1805),
      Xm = Qm(1807),
      Om = Qm(1375);

    function nm(mm) {
      am.NotificationProvider.showCustomPopup({
        body: xm => (0, Om.jsx)(Xm.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: xm
          },
          children: (0, Om.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: mm.map((mm => {
              let {
                name: xm,
                amount: Qm
              } = mm;
              return (0, Om.jsx)("li", {
                children: `+${Qm.toLocaleString()} ${xm}`
              }, xm)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);