export const id = 359;
export const ids = [359];
export const modules = {
  54369: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      openSeasonPassRewardsCreditedPopup: () => lE
    });
    var uE = XE(1850),
      OE = XE(1859),
      pE = XE(1412);

    function lE(EE) {
      uE.NotificationProvider.showCustomPopup({
        body: mE => (0, pE.jsx)(OE.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: mE
          },
          children: (0, pE.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: EE.map((EE => {
              let {
                name: mE,
                amount: XE
              } = EE;
              return (0, pE.jsx)("li", {
                children: `+${XE.toLocaleString()} ${mE}`
              }, mE)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);