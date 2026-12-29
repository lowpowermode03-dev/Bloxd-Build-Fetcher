export const id = 371;
export const ids = [371];
export const modules = {
  55612: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      openSeasonPassRewardsCreditedPopup: () => Oh
    });
    var xh = Bh(1804),
      Vh = Bh(1806),
      kh = Bh(1364);

    function Oh(hh) {
      xh.NotificationProvider.showCustomPopup({
        body: bh => (0, kh.jsx)(Vh.l, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: bh
          },
          children: (0, kh.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: hh.map((hh => {
              let {
                name: bh,
                amount: Bh
              } = hh;
              return (0, kh.jsx)("li", {
                children: `+${Bh.toLocaleString()} ${bh}`
              }, bh)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);