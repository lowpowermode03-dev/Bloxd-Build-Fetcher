export const id = 371;
export const ids = [371];
export const modules = {
  55662: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      openSeasonPassRewardsCreditedPopup: () => XK
    });
    var pK = iK(1854),
      aK = iK(1856),
      AK = iK(1368);

    function XK(KK) {
      pK.NotificationProvider.showCustomPopup({
        body: wK => (0, AK.jsx)(aK.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: wK
          },
          children: (0, AK.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: KK.map((KK => {
              let {
                name: wK,
                amount: iK
              } = KK;
              return (0, AK.jsx)("li", {
                children: `+${iK.toLocaleString()} ${wK}`
              }, wK)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);