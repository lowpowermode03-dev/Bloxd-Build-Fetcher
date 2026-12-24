export const id = 367;
export const ids = [367];
export const modules = {
  55121: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      openSeasonPassRewardsCreditedPopup: () => mi
    });
    var ei = Ui(1803),
      Ri = Ui(1807),
      Wi = Ui(1366);

    function mi(ii) {
      ei.NotificationProvider.showCustomPopup({
        body: ui => (0, Wi.jsx)(Ri.j, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: ui
          },
          children: (0, Wi.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: ii.map((ii => {
              let {
                name: ui,
                amount: Ui
              } = ii;
              return (0, Wi.jsx)("li", {
                children: `+${Ui.toLocaleString()} ${ui}`
              }, ui)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);