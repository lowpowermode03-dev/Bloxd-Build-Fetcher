export const id = 375;
export const ids = [375];
export const modules = {
  56134: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      openSeasonPassRewardsCreditedPopup: () => dU
    });
    var EU = aU(1897),
      cU = aU(1901),
      XU = aU(1455);

    function dU(UU) {
      EU.NotificationProvider.showCustomPopup({
        body: pU => (0, XU.jsx)(cU.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: pU
          },
          children: (0, XU.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: UU.map((UU => {
              let {
                name: pU,
                amount: aU
              } = UU;
              return (0, XU.jsx)("li", {
                children: `+${aU.toLocaleString()} ${pU}`
              }, pU)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);