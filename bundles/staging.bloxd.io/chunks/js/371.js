export const id = 371;
export const ids = [371];
export const modules = {
  55519: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      openSeasonPassRewardsCreditedPopup: () => vw
    });
    var sw = xw(1897),
      Kw = xw(1904),
      ow = xw(1446);

    function vw(ww) {
      sw.NotificationProvider.showCustomPopup({
        body: dw => (0, ow.jsx)(Kw.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: dw
          },
          children: (0, ow.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ww.map((ww => {
              let {
                name: dw,
                amount: xw
              } = ww;
              return (0, ow.jsx)("li", {
                children: `+${xw.toLocaleString()} ${dw}`
              }, dw)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);