export const id = 366;
export const ids = [366];
export const modules = {
  55049: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      openSeasonPassRewardsCreditedPopup: () => KI
    });
    var AI = eI(1736),
      XI = eI(1743),
      aI = eI(1336);

    function KI(II) {
      AI.NotificationProvider.showCustomPopup({
        body: LI => (0, aI.jsx)(XI.m, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: LI
          },
          children: (0, aI.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: II.map((II => {
              let {
                name: LI,
                amount: eI
              } = II;
              return (0, aI.jsx)("li", {
                children: `+${eI.toLocaleString()} ${LI}`
              }, LI)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);