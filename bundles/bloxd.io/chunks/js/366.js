export const id = 366;
export const ids = [366];
export const modules = {
  54936: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      openSeasonPassRewardsCreditedPopup: () => xk
    });
    var Qk = Gk(1757),
      hk = Gk(1762),
      ck = Gk(1322);

    function xk(kk) {
      Qk.NotificationProvider.showCustomPopup({
        body: mk => (0, ck.jsx)(hk.k, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: mk
          },
          children: (0, ck.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: kk.map((kk => {
              let {
                name: mk,
                amount: Gk
              } = kk;
              return (0, ck.jsx)("li", {
                children: `+${Gk.toLocaleString()} ${mk}`
              }, mk)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);