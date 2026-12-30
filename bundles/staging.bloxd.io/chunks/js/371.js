export const id = 371;
export const ids = [371];
export const modules = {
  55740: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      openSeasonPassRewardsCreditedPopup: () => Dm
    });
    var dm = Um(1814),
      xm = Um(1820),
      Am = Um(1361);

    function Dm(mm) {
      dm.NotificationProvider.showCustomPopup({
        body: Hm => (0, Am.jsx)(xm.m, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: Hm
          },
          children: (0, Am.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: mm.map((mm => {
              let {
                name: Hm,
                amount: Um
              } = mm;
              return (0, Am.jsx)("li", {
                children: `+${Um.toLocaleString()} ${Hm}`
              }, Hm)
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