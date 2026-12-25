export const id = 367;
export const ids = [367];
export const modules = {
  54983: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      openSeasonPassRewardsCreditedPopup: () => gt
    });
    var kt = Bt(1781),
      St = Bt(1784),
      Nt = Bt(1338);

    function gt(tt) {
      kt.NotificationProvider.showCustomPopup({
        body: rt => (0, Nt.jsx)(St.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: rt
          },
          children: (0, Nt.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: tt.map((tt => {
              let {
                name: rt,
                amount: Bt
              } = tt;
              return (0, Nt.jsx)("li", {
                children: `+${Bt.toLocaleString()} ${rt}`
              }, rt)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);