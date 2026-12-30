export const id = 373;
export const ids = [373];
export const modules = {
  55886: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      openSeasonPassRewardsCreditedPopup: () => TD
    });
    var cD = aD(1870),
      mD = aD(1877),
      kD = aD(1435);

    function TD(DD) {
      cD.NotificationProvider.showCustomPopup({
        body: ED => (0, kD.jsx)(mD.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: ED
          },
          children: (0, kD.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: DD.map((DD => {
              let {
                name: ED,
                amount: aD
              } = DD;
              return (0, kD.jsx)("li", {
                children: `+${aD.toLocaleString()} ${ED}`
              }, ED)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);