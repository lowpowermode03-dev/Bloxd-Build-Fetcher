export const id = 366;
export const ids = [366];
export const modules = {
  54959: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      openSeasonPassRewardsCreditedPopup: () => ZF
    });
    var EF = yF(1789),
      VF = yF(1798),
      UF = yF(1343);

    function ZF(FF) {
      EF.NotificationProvider.showCustomPopup({
        body: LF => (0, UF.jsx)(VF.l, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: LF
          },
          children: (0, UF.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: FF.map((FF => {
              let {
                name: LF,
                amount: yF
              } = FF;
              return (0, UF.jsx)("li", {
                children: `+${yF.toLocaleString()} ${LF}`
              }, LF)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);