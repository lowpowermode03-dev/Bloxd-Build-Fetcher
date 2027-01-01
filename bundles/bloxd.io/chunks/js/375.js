export const id = 375;
export const ids = [375];
export const modules = {
  55717: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      openSeasonPassRewardsCreditedPopup: () => gC
    });
    var IC = zC(1874),
      wC = zC(1880),
      cC = zC(1449);

    function gC(CC) {
      IC.NotificationProvider.showCustomPopup({
        body: FC => (0, cC.jsx)(wC.g, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: FC
          },
          children: (0, cC.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: CC.map((CC => {
              let {
                name: FC,
                amount: zC
              } = CC;
              return (0, cC.jsx)("li", {
                children: `+${zC.toLocaleString()} ${FC}`
              }, FC)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);