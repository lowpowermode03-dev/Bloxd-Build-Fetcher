export const id = 365;
export const ids = [365];
export const modules = {
  54802: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      openSeasonPassRewardsCreditedPopup: () => fV
    });
    var kV = FV(1863),
      iV = FV(1870),
      lV = FV(1444);

    function fV(VV) {
      kV.NotificationProvider.showCustomPopup({
        body: GV => (0, lV.jsx)(iV.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: GV
          },
          children: (0, lV.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: VV.map((VV => {
              let {
                name: GV,
                amount: FV
              } = VV;
              return (0, lV.jsx)("li", {
                children: `+${FV.toLocaleString()} ${GV}`
              }, GV)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);